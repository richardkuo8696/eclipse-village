"""共用工具：把音符交給 FluidSynth 取樣音源演奏，再用 numpy 混音。"""
import os, subprocess, tempfile
import mido
import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

SR = 44100
FONT = os.environ.get('SOUNDFONT', '/usr/share/sounds/sf2/MuseScore_General_Full.sf2')
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def pitch(name):
    """'Bb4' → 70"""
    shift = name.count('#') - name.count('b')
    return 12 * (int(name[-1]) + 1) + NOTE[name[0]] + shift


class Score:
    """時間單位是拍。每個聲部一個 GM 音色。"""

    def __init__(self, bpm, seed=1):
        self.bpm, self.parts, self.rng = bpm, {}, np.random.default_rng(seed)

    def part(self, name, program, volume=90, pan=64):
        self.parts[name] = dict(program=program, volume=volume, pan=pan, notes=[])

    def add(self, part, at, note, length, vel=70, loose=0.012):
        late = abs(self.rng.normal(0, loose))
        vel = int(np.clip(vel + self.rng.normal(0, 3), 1, 127))
        self.parts[part]['notes'].append((at + late, pitch(note) if isinstance(note, str) else note, length, vel))

    def render(self, seconds):
        mid = mido.MidiFile(ticks_per_beat=960)
        for channel, p in enumerate(self.parts.values()):
            ch = channel + (channel >= 9)  # 第 10 軌是鼓組
            events = []
            for at, note, length, vel in p['notes']:
                events += [(at, 1, 'note_on', note, vel), (at + length, 0, 'note_off', note, 0)]
            track = mido.MidiTrack()
            mid.tracks.append(track)
            if channel == 0:
                track.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(self.bpm)))
            track.append(mido.Message('program_change', channel=ch, program=p['program']))
            for control, value in ((7, p['volume']), (10, p['pan']), (91, 0), (93, 0)):
                track.append(mido.Message('control_change', channel=ch, control=control, value=value))
            now = 0
            for at, _, kind, note, vel in sorted(events):
                tick = round(at * 960)
                track.append(mido.Message(kind, channel=ch, note=note, velocity=vel, time=tick - now))
                now = tick
        with tempfile.TemporaryDirectory() as d:
            mid.save(f'{d}/a.mid')
            subprocess.run(['fluidsynth', '-ni', '-q', '-R', '0', '-C', '0', '-g', '0.6', '-r', str(SR),
                            '-o', 'synth.dynamic-sample-loading=1', '-O', 'float', '-T', 'raw',
                            '-F', f'{d}/a.raw', FONT, f'{d}/a.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            audio = np.fromfile(f'{d}/a.raw', np.float32).reshape(-1, 2)
        return fit(audio, seconds)


def fit(audio, seconds):
    n = int(seconds * SR)
    return np.pad(audio[:n], ((0, max(0, n - len(audio))), (0, 0)))


def t(seconds):
    return np.arange(int(seconds * SR)) / SR


def filt(x, kind, hz, order=2):
    return sosfilt(butter(order, hz, kind, fs=SR, output='sos'), x, axis=0)


def stereo(x, pan=0.0):
    a = (pan + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], 1) * 1.2


def reverb(x, seconds=2.6, wet=0.25, dark=5200, seed=5):
    """村莊廣場的空間感：衰減雜訊當殘響"""
    rng = np.random.default_rng(seed)
    n = t(seconds)
    ir = rng.normal(size=(len(n), 2)) * np.exp(-6.2 * n / seconds)[:, None]
    ir[: int(0.018 * SR)] = 0
    ir = filt(filt(ir, 'low', dark), 'high', 180)
    ir /= np.sqrt((ir ** 2).sum(0))
    out = np.stack([fftconvolve(x[:, c], ir[:, c])[: len(x)] for c in (0, 1)], 1)
    return x * (1 - wet * 0.4) + out * wet


def fade_out(x, seconds):
    n = min(len(x), int(seconds * SR))
    x = x.copy()
    x[-n:] *= np.cos(np.linspace(0, np.pi / 2, n))[:, None] ** 2
    return x


def save(x, path, lufs=None, peak=-1.5, rate=32000, kbps=72, mono=False):
    """依響度（或只依峰值）調整音量後存成 mp3"""
    x = x.astype(np.float64)
    limit = 10 ** (peak / 20)
    if lufs is None:
        x *= limit / np.abs(x).max()
    else:
        raw = x.astype(np.float32).tobytes()
        log = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'],
                             input=raw, capture_output=True).stderr.decode()
        now = float(log.rsplit('I:', 1)[1].split('LUFS')[0])
        x *= 10 ** ((lufs - now) / 20)
        over = np.abs(x) > limit * 0.8  # 只有尖峰會被柔化
        soft = limit * 0.8 + limit * 0.2 * np.tanh((np.abs(x) - limit * 0.8) / (limit * 0.2))
        x = np.where(over, np.sign(x) * soft, x)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-',
                    '-ar', str(rate), '-ac', '1' if mono else '2', '-c:a', 'libmp3lame', '-b:a', f'{kbps}k', '-map_metadata', '-1', path],
                   input=x.astype(np.float32).tobytes(), check=True)
