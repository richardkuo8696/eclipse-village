"""背景音樂。每首是「一圈 + 尾音」，播放程式讓下一圈疊在尾音上，所以接縫聽不出來。
執行：python tools/audio/music.py docs/assets/audio"""
import sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from synth import SR, Score, fade_out, filt, fit, pitch, reverb, save, stereo, t

TAIL = 4.0  # 秒，要和 src/audio/sounds.js 的 TAIL 相同

CHORD = {
    'F': 'F A C', 'C': 'C E G', 'Dm': 'D F A', 'Bb': 'Bb D F', 'Gm': 'G Bb D', 'Am': 'A C E', 'A': 'A C# E', 'G': 'G B D',
    'Gm7': 'G Bb D F', 'Csus': 'C F G', 'Dm9': 'D F A E', 'Bbmaj7': 'Bb D F A', 'Gm9': 'G Bb D A', 'Fmaj7': 'F A C E',
    'Ebmaj7': 'Eb G Bb D', 'Asus': 'A D E',
}


def tones(chord, low):
    """從 low 往上排的和弦音（MIDI 音高），連續三個八度"""
    classes = sorted({pitch(n + '4') % 12 for n in CHORD[chord].split()})
    return [n for n in range(low, low + 37) if n % 12 in classes]


def root(chord, low):
    return next(n for n in range(low, low + 12) if n % 12 == pitch(CHORD[chord].split()[0] + '4') % 12)


def tune(score, part, start, text, vel, octave=0):
    """'A5:2 C6:1 -:3' → 旋律。冒號後面是拍數"""
    at = start
    for word in text.replace('|', ' ').split():
        name, beats = word.split(':')
        if name != '-':
            score.add(part, at, pitch(name) + 12 * octave, float(beats) * 0.96, vel)
        at += float(beats)
    return at


def finish(score, beats, wet, name, lufs, extra=None):
    loop = beats * 60 / score.bpm
    x = reverb(score.render(loop + TAIL), wet=wet)
    if extra is not None:
        x += extra(loop)
    x = filt(x, 'high', 45)
    save(fade_out(x, 1.2), f'{sys.argv[1]}/{name}.mp3', lufs=lufs)
    return f'{name}: loop = {loop:.6f}'


def village():
    """月下村莊：首頁和等人時，溫暖的圓舞曲"""
    s = Score(92, 3)
    s.part('box', 10, 92, 74); s.part('cel', 8, 74, 50); s.part('flute', 73, 74, 56)
    s.part('harp', 46, 88, 44); s.part('bass', 45, 82, 64); s.part('str', 48, 50, 70); s.part('horn', 60, 40, 84)
    bars = 'F C Dm Bb F Gm7 Csus C | F C Dm Bb Gm7 C F F | Dm Am Bb F Gm Dm Bb C'.replace('|', '').split()
    for i, c in enumerate(bars):
        at = i * 3
        up = tones(c, 53)
        s.add('bass', at, root(c, 36), 1.4, 72)
        if i % 2:
            s.add('bass', at + 2, root(c, 36) + 7, 0.8, 50)
        for k, n in enumerate([0, 2, 4, 3, 2, 1]):
            s.add('harp', at + k / 2, up[n], 1.6, 62 if k == 0 else 48)
        for n in up[:3]:
            s.add('str', at, n, 3.05, 50, 0.03)
        if i >= 16:
            s.add('horn', at, up[1], 2.9, 46)
    a1 = 'A5:2 C6:1 | G5:3 | F5:2 A5:1 | D5:3 | C5:1 F5:1 A5:1 | Bb5:1 A5:1 G5:1 | G5:3 | E5:1 F5:1 G5:1'
    a2 = 'A5:2 C6:1 | G5:2 E6:1 | D6:2 C6:1 | Bb5:2 A5:1 | G5:1 A5:1 Bb5:1 | A5:2 G5:1 | F5:3 | -:3'
    b = 'F5:2 A5:1 | E5:3 | D5:2 F5:1 | C5:3 | Bb5:1 A5:1 G5:1 | A5:2 F5:1 | G5:1 F5:1 D5:1 | E5:2 G5:1'
    tune(s, 'box', 0, a1, 70); tune(s, 'box', 24, a2, 72); tune(s, 'flute', 24, a2, 50, -1)
    tune(s, 'flute', 48, b, 66); tune(s, 'cel', 48, b, 40, 1)
    for at, n in ((43, 'C6'), (43.5, 'F6'), (44, 'A6'), (45, 'G6'), (46, 'E6')):
        s.add('cel', at, n, 2, 40)
    return finish(s, 72, 0.26, 'village', -20)


def crickets(loop):
    """遠處蟲鳴和微風，頭尾用尾音長度交叉淡接"""
    x = t(loop + TAIL)
    rng = np.random.default_rng(9)
    out = np.zeros((len(x), 2))
    for hz, rate, pan, gain in ((4150, 0.83, -0.7, 0.004), (4620, 0.61, 0.75, 0.003)):
        chirp = np.clip(np.sin(2 * np.pi * rate * x), 0, 1) ** 2 * (0.5 + 0.5 * np.sin(2 * np.pi * 27 * x))
        out += stereo(np.sin(2 * np.pi * hz * x) * chirp * gain, pan)
    wind = filt(rng.normal(size=(len(x), 2)), 'band', [180, 620], 1)
    out += wind * (0.010 + 0.006 * np.sin(2 * np.pi * x / 11))[:, None]
    n = int(TAIL * SR)
    ramp = np.sin(np.linspace(0, np.pi / 2, n))[:, None]
    out[:n] *= ramp
    out[-n:] *= ramp[::-1]
    return out


def night():
    """月蝕之夜：神祕、空曠，不做任何像提示音的突出聲響"""
    s = Score(66, 4)
    s.part('harp', 46, 84, 46); s.part('choir', 53, 58, 72); s.part('low', 48, 60, 58); s.part('cel', 8, 70, 82)
    s.part('bass', 43, 66, 64); s.part('vib', 11, 50, 40)
    bars = 'Dm9 Bbmaj7 Gm9 Asus Dm9 Fmaj7 Ebmaj7 A Bbmaj7 Gm9 Ebmaj7 Asus'.split()
    for i, c in enumerate(bars):
        at = i * 4
        up = tones(c, 50)
        s.add('bass', at, root(c, 33), 3.9, 54, 0.02)
        for n in (up[0], up[2]):
            s.add('low', at, n, 4.1, 48, 0.04)
        for n in up[3:6]:
            s.add('choir', at, n, 4.15, 50, 0.05)
        for k, n in enumerate([1, 3, 5, 6, 5, 4, 3, 2]):
            if (i + k) % 5 != 4:
                s.add('harp', at + k / 2, up[n], 2.4, 46 + 6 * (k == 0), 0.02)
        s.add('vib', at + 2.5, up[7], 2, 34)
    tune(s, 'cel', 0, '-:4 | A5:1.5 D6:.5 E6:2 | -:1 F6:1 E6:1 C6:1 | D6:4 | -:4 | A5:1.5 C6:.5 E6:2 | -:1 D6:1 Bb5:1 G5:1 | A5:4'
         '| -:2 D6:1 F6:1 | E6:1.5 D6:.5 Bb5:2 | -:1 G5:1 Bb5:1 D6:1 | E6:4', 50)
    return finish(s, 48, 0.42, 'night', -22, crickets)


def day():
    """營火議論：輕巧的撥弦，中頻留給大家說話"""
    s = Score(104, 5)
    s.part('pizz', 45, 88, 48); s.part('bass', 32, 78, 64); s.part('mar', 12, 70, 84); s.part('clar', 71, 52, 60)
    s.part('harp', 46, 66, 36); s.part('str', 48, 36, 74); s.part('glock', 9, 36, 90)
    bars = 'Dm G Dm C Dm G Bb A F C Gm Dm Bb C Dm A F C Bb F Gm Dm Bb A'.split()
    for i, c in enumerate(bars):
        at = i * 4
        part = i // 8
        up = tones(c, 55)
        r = root(c, 33)
        s.add('bass', at, r, 0.9, 72); s.add('bass', at + 1.5, r, 0.4, 50); s.add('bass', at + 2, r + 7, 0.9, 62)
        if i % 4 == 3:
            s.add('bass', at + 3.5, r + 5, 0.4, 54)
        for k in ((1, 3) if part == 0 else (0.5, 1, 2.5, 3)):
            for n in up[1:3]:
                s.add('pizz', at + k, n, 0.4, 58 if k == int(k) else 44)
        if part != 0:
            for k, n in enumerate([0, 2, 1, 3, 2, 4, 3, 1]):
                if (k + i) % 3:
                    s.add('mar', at + k / 2, up[n], 0.5, 46)
        if part == 2:
            for n in up[:3]:
                s.add('str', at, n, 4.05, 44, 0.03)
            for k, n in enumerate([0, 2, 4, 5]):
                s.add('harp', at + k, up[n], 1.6, 48)
    tune(s, 'clar', 0, 'A4:.5 D5:.5 E5:.5 F5:1.5 -:1 | -:4 | F5:.5 E5:.5 D5:.5 E5:1.5 -:1 | -:4 | A4:.5 D5:.5 E5:.5 F5:1.5 -:1 | G5:1 F5:1 D5:2 | -:4 | C#5:1 E5:1 A4:2', 56)
    tune(s, 'pizz', 32, '-:2 A5:.5 C6:.5 A5:1 | G5:1 E5:1 -:2 | -:2 G5:.5 Bb5:.5 G5:1 | A5:1 F5:1 -:2 | -:2 F5:.5 Bb5:.5 D6:1 | C6:1 G5:1 -:2 | F5:.5 E5:.5 D5:1 -:2 | -:4', 64)
    tune(s, 'clar', 64, 'A5:3 G5:1 | E5:4 | D5:1 F5:1 Bb5:2 | A5:4 | G5:1.5 A5:.5 Bb5:2 | A5:2 F5:2 | D5:1 E5:1 F5:2 | E5:4', 48)
    tune(s, 'glock', 64, '-:2 C6:1 F6:1 | -:4 | -:2 Bb5:1 D6:1 | -:4 | -:2 D6:1 G6:1 | -:4 | -:2 F6:1 D6:1 | -:4', 36)
    return finish(s, 96, 0.2, 'day', -21)


def vote():
    """最後投票：心跳般的低音和越來越緊的弦樂"""
    s = Score(120, 6)
    s.part('cello', 45, 84, 52); s.part('stac', 48, 58, 70); s.part('timp', 47, 84, 64); s.part('trem', 44, 50, 76)
    s.part('bell', 14, 46, 60); s.part('horn', 60, 50, 84); s.part('cel', 8, 56, 40)
    bars = 'Dm Dm Bb Bb Gm Gm A A Dm Ebmaj7 Asus A'.split()
    for i, c in enumerate(bars):
        at = i * 4
        up = tones(c, 50)
        r = root(c, 38)
        for k, n in enumerate([0, 0, 7, 0, 12, 0, 7, 0]):
            s.add('cello', at + k / 2, r + n, 0.4, 66 if k % 4 == 0 else 50)
            if i >= 4:
                s.add('stac', at + k / 2, up[2 + k % 2], 0.22, 56 if k % 4 == 0 else 42)
        s.add('timp', at, root(c, 36), 0.8, 60); s.add('timp', at + 0.5, root(c, 36), 0.8, 42)
        for n in up[3:5]:
            s.add('trem', at, n, 4.05, 38 + 2 * i, 0.02)
        if i % 4 == 0:
            s.add('bell', at, 'D4' if i != 4 else 'G4', 6, 46)
    tune(s, 'cel', 0, '-:2 A5:.5 D6:.5 E6:.5 F6:.5 | E6:4 | -:2 A5:.5 D6:.5 F6:.5 E6:.5 | D6:4', 50)
    tune(s, 'horn', 16, 'D4:2 G4:2 | Bb4:4 | A4:2 C#5:2 | E5:4 | F5:3 E5:1 | D5:2 Bb4:2 | A4:4 | C#5:4', 58)
    return finish(s, 48, 0.24, 'vote', -20)


if __name__ == '__main__':
    with ProcessPoolExecutor(4) as pool:
        for job in [pool.submit(f) for f in (village, night, day, vote)]:
            print(job.result())
