"""音效與過場短曲。執行：python tools/audio/sfx.py docs/assets/audio [名稱…]"""
import sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from synth import SR, Score, fade_out, filt, fit, reverb, save, stereo, t


def band(seed=1, bpm=60):
    s = Score(bpm, seed)
    for name, program, volume, pan in (
        ('harp', 46, 96, 50), ('cel', 8, 90, 76), ('box', 10, 90, 64), ('glock', 9, 70, 84), ('bell', 14, 84, 64), ('str', 48, 70, 60),
        ('choir', 52, 70, 68), ('horn', 60, 86, 80), ('low', 57, 80, 44), ('timp', 47, 110, 64), ('pizz', 45, 96, 50), ('clar', 71, 84, 76),
        ('bassoon', 70, 88, 46), ('wood', 115, 90, 64), ('flute', 73, 74, 72)):
        s.part(name, program, volume, pan)
    return s


def run(s, part, at, notes, step, length, vel, grow=0):
    for i, n in enumerate(notes.split()):
        s.add(part, at + i * step, n, length, vel + grow * i, 0.004)


def chord(s, part, at, notes, length, vel):
    for n in notes.split():
        s.add(part, at, n, length, vel, 0.01)


def air(seconds, lo, hi, shape, seed=2, pan=(0, 0)):
    """會移動的氣流聲。shape 是 0..1 的音量曲線函式"""
    x = t(seconds)
    u = x / seconds
    noise = filt(np.random.default_rng(seed).normal(size=len(x)), 'band', [lo, hi], 2)
    p = (pan[0] + (pan[1] - pan[0]) * u + 1) * np.pi / 4
    return np.stack([noise * np.cos(p), noise * np.sin(p)], 1) * shape(u)[:, None]


def ping(seconds, partials, decay, gain=0.3):
    """清脆的合成音：(頻率, 音量) 疊加，自然衰減"""
    x = t(seconds)
    y = sum(a * np.sin(2 * np.pi * f * x) * np.exp(-x * decay * (1 + i * 0.6)) for i, (f, a) in enumerate(partials))
    return stereo(y * np.minimum(1, x / 0.002) * gain)


# ── 操作 ──
def tap():
    return ping(0.16, [(880, 1), (1760, 0.35)], 34), 0.1
def confirm():
    s = band(); run(s, 'cel', 0, 'A5 D6', 0.08, 0.5, 90)
    return s.render(0.8), 0.15
def cancel():
    s = band(); run(s, 'cel', 0, 'D6 A5', 0.08, 0.3, 70)
    return s.render(0.6), 0.12
def click():
    return ping(0.09, [(520, 1), (1040, 0.3)], 60), 0
def join():
    s = band(); run(s, 'box', 0, 'F5 A5 C6', 0.09, 0.8, 88)
    return s.render(1.1), 0.2
def leave():
    s = band(); run(s, 'box', 0, 'C6 F5', 0.12, 0.8, 70)
    return s.render(1.0), 0.2
def message():
    return ping(0.3, [(1175, 1), (2350, 0.2)], 16, 0.25), 0.2


# ── 公開的流程提示 ──
def title():
    """過場大字落下的重音：低沉的一擊，帶一點金屬光澤"""
    s = band(17); s.add('timp', 0, 'D2', 1.2, 104); chord(s, 'pizz', 0, 'D3 A3', 0.5, 84); run(s, 'glock', 0.02, 'A6 D7', 0.07, 1, 46)
    return s.render(1.6), 0.3
def deal():
    s = band(2); run(s, 'harp', 0, 'D4 F4 A4 D5 F5 A5 D6 F6', 0.055, 1.6, 62, 4); s.add('glock', 0.5, 'A6', 1.5, 60)
    return s.render(2.4), 0.35
def nightfall():
    s = band(3); s.add('bell', 0, 'D4', 4, 88); run(s, 'harp', 0.5, 'A5 F5 E5 D5 A4 F4 D4 A3', 0.13, 2, 64, -3)
    chord(s, 'choir', 0.4, 'D4 A4 E5', 2.6, 44)
    return s.render(4.2) + fit(air(3.5, 250, 900, lambda u: 0.03 * np.sin(np.pi * u) ** 2, pan=(-0.8, 0.8)), 4.2), 0.45
def beat():
    s = band(4); s.add('bell', 0, 'A4', 2, 62); s.add('cel', 0, 'A5', 1.2, 70)
    return s.render(1.8), 0.35
def vision():
    s = band(5); run(s, 'cel', 0, 'D5 A5 E6 A6', 0.1, 1.4, 66); chord(s, 'choir', 0, 'A4 E5', 0.9, 40)
    return s.render(2.2), 0.45
def dawn():
    s = band(6); chord(s, 'str', 0, 'F3 C4 A4', 3.6, 62); chord(s, 'horn', 0.9, 'F4 C5', 2.6, 58)
    run(s, 'harp', 0.3, 'F4 A4 C5 F5 A5 C6 F6 A6', 0.14, 2, 56, 3); run(s, 'flute', 1.5, 'C6 F6 A6', 0.22, 0.4, 62)
    s.add('bell', 1.5, 'F4', 3, 60)
    return s.render(5.0), 0.35
def vote_open():
    s = band(7); s.add('timp', 0, 'D2', 2, 110); s.add('bell', 0, 'D4', 3, 100); chord(s, 'low', 0.02, 'D3 A3', 1.2, 70)
    return s.render(3.0), 0.35
def tick():
    s = band(8); s.add('wood', 0, 'C6', 0.1, 84)
    return s.render(0.25), 0.05
def hurry():
    s = band(9); run(s, 'bell', 0, 'A4 A4', 0.35, 1.5, 70)
    return s.render(2.0), 0.25


# ── 揭曉。只在結果公開後播放 ──
def reveal():
    s = band(10)
    for i in range(34):
        s.add('timp', i * 0.052, 'A2', 0.1, 34 + i * 2, 0.004)
    chord(s, 'str', 0, 'A3 D4 E4', 1.75, 58)
    return s.render(2.1), 0.2
def out():
    s = band(11); s.add('timp', 0, 'D2', 1.5, 122); chord(s, 'low', 0, 'D2 A2 D3', 0.9, 92); s.add('bell', 0, 'D4', 2, 60)
    return s.render(2.2), 0.35
def swap():
    s = band(12); run(s, 'harp', 0.02, 'D5 F5 A5 C6', 0.05, 0.6, 58)
    return s.render(0.9) + fit(air(0.55, 500, 3200, lambda u: 0.16 * np.sin(np.pi * u) ** 2, pan=(-0.9, 0.9)), 0.9), 0.2
def arrow():
    """箭離弦、飛過、命中"""
    s = band(18); s.add('pizz', 0, 'D3', 0.2, 118); s.add('wood', 0.42, 'G4', 0.1, 100); s.add('timp', 0.42, 'A2', 0.6, 90)
    return s.render(1.0) + fit(air(0.42, 900, 5200, lambda u: 0.22 * np.sin(np.pi * u) ** 1.5, pan=(-0.9, 0.9)), 1.0), 0.2
def win_village():
    s = band(13, 60)
    run(s, 'harp', 0, 'C4 F4 A4 C5 F5 A5 C6 F6', 0.05, 1.5, 70, 3)
    run(s, 'horn', 0.4, 'C4 F4 A4', 0.2, 0.22, 92); chord(s, 'horn', 1.0, 'F4 A4 C5', 0.75, 96); chord(s, 'horn', 1.8, 'F4 Bb4 D5', 0.55, 92); chord(s, 'horn', 2.4, 'G4 C5 E5', 0.55, 94); chord(s, 'horn', 3.0, 'F4 A4 C5 F5', 2, 104)
    chord(s, 'str', 1.0, 'F3 C4 A4', 0.8, 78); chord(s, 'str', 1.8, 'Bb3 D4 F4', 0.6, 78); chord(s, 'str', 2.4, 'C4 E4 G4', 0.6, 80); chord(s, 'str', 3.0, 'F3 C4 F4 A4', 2.2, 88)
    for at, n in ((1.0, 'F2'), (1.8, 'Bb2'), (2.4, 'C3'), (3.0, 'F2')):
        s.add('timp', at, n, 1, 100)
    run(s, 'glock', 3.0, 'F6 A6 C7', 0.12, 1.5, 78)
    return s.render(6.0), 0.3
def howl():
    """合成的狼嚎：音高上揚、停住、滑落"""
    x = t(2.6)
    hz = np.interp(x, [0, 0.35, 0.6, 1.6, 2.6], [290, 520, 585, 560, 330]) * (1 + 0.012 * np.sin(2 * np.pi * 5.2 * x) * np.clip(x - 0.6, 0, 1))
    ph = 2 * np.pi * np.cumsum(hz) / SR
    y = np.sin(ph) + 0.42 * np.sin(2 * ph) + 0.16 * np.sin(3 * ph) + 0.06 * np.sin(4 * ph)
    y += filt(np.random.default_rng(3).normal(size=len(x)), 'band', [500, 1400]) * 0.10
    return stereo(y * np.interp(x, [0, 0.25, 0.7, 1.7, 2.6], [0, 0.6, 1, 0.8, 0]) * 0.055, -0.15)
def win_wolf():
    s = band(14); chord(s, 'low', 0, 'D2 A2 D3 F3', 1.4, 100); chord(s, 'low', 1.5, 'Bb1 F2 Bb2 D3', 1.2, 96); chord(s, 'low', 2.8, 'D2 A2 D3', 2.2, 104)
    chord(s, 'choir', 0, 'D4 F4 A4', 1.5, 84); chord(s, 'choir', 1.5, 'D4 F4 Bb4', 1.3, 88); chord(s, 'choir', 2.8, 'D4 F4 A4 D5', 2.2, 96)
    for at in (0, 1.5, 2.8, 2.95):
        s.add('timp', at, 'D2', 1.5, 118)
    s.add('bell', 2.8, 'D4', 3, 80)
    x = s.render(6.4)
    h = howl()
    at = int(2.9 * SR)
    x[at:at + len(h)] += h
    return x, 0.42
def win_scapegoat():
    s = band(15); run(s, 'pizz', 0, 'D4 F4 G#4 A4', 0.2, 0.3, 90); run(s, 'bassoon', 0.8, 'A3 G#3 G3 F#3', 0.2, 0.2, 92)
    run(s, 'clar', 1.6, 'D5 E5 F5 F#5 G5 G#5', 0.1, 0.12, 80); s.add('clar', 2.2, 'A5', 0.6, 92); chord(s, 'pizz', 2.9, 'D3 A3 D4 F#4', 0.6, 104)
    s.add('glock', 2.9, 'D6', 1, 84); s.add('timp', 2.9, 'D2', 1, 90)
    return s.render(4.2), 0.25
def win_none():
    s = band(16); run(s, 'box', 0, 'A5 D6 E6 C6 G5', 0.34, 1.6, 74); chord(s, 'str', 0, 'D4 G4 A4', 1.7, 50); chord(s, 'str', 1.7, 'C4 E4 G4 D5', 2.4, 50)
    return s.render(4.8), 0.4

# ── 出局演出。每段都是 0 秒蓄力、0.9 命中、1.45 膝蓋著地、2.0 倒地、3.2 結束，和 src/ui 的動畫一致 ──
HIT, KNEE, FALL, KILL = 0.9, 1.45, 2.0, 3.2


def put(x, at, y, gain=1.0):
    """把 y 疊到 x 的第 at 秒"""
    i = int(at * SR)
    n = min(len(y), len(x) - i)
    x[i:i + n] += y[:n] * gain


def thud(top, low, decay, seconds=0.7, dirt=0.8, seed=1):
    """悶響：音高快速下墜的低音，加上一點中頻讓手機喇叭也聽得到"""
    x = t(seconds)
    hz = low + (top - low) * np.exp(-x * 26)
    y = np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(hz) / SR)) * np.exp(-x * decay)
    grit = filt(np.random.default_rng(seed).normal(size=len(x)), 'band', [160, 1100]) * np.exp(-x * decay * 2.4)
    return stereo((y * 0.6 + grit * dirt) * np.minimum(1, x / 0.002))


def crack(seconds, lo, hi, decay, seed=2):
    """短促的寬頻爆裂聲"""
    x = t(seconds)
    y = filt(np.random.default_rng(seed).normal(size=(len(x), 2)), 'band', [lo, hi])
    return y * (np.exp(-x * decay) * np.minimum(1, x / 0.001))[:, None]


def stage(charge=0.16, seed=20):
    """共用的底：蓄力的低頻、膝蓋著地、倒地悶響與衣物聲"""
    x = np.zeros((int(KILL * SR), 2))
    u = t(HIT)
    k = u / HIT
    hum = np.tanh(2.5 * np.sin(2 * np.pi * np.cumsum(62 + 34 * k ** 2) / SR))
    put(x, 0, stereo(hum * k ** 2.2 * charge))
    put(x, 0, air(HIT, 140, 700, lambda q: charge * 0.9 * q ** 3, seed))
    put(x, KNEE, thud(170, 70, 20, seed=seed + 1), 0.30)
    put(x, FALL, thud(150, 52, 11, seed=seed + 2), 0.55)
    put(x, FALL - 0.12, air(0.4, 300, 1800, lambda q: 0.05 * np.sin(np.pi * q) ** 2, seed + 3))
    return x


def ring(partials, seconds, decay, gain):
    x = t(seconds)
    return stereo(sum(np.sin(2 * np.pi * f * x + i) * np.exp(-x * decay * (1 + 0.25 * i)) for i, f in enumerate(partials)) * gain * np.minimum(1, x / 0.003), 0.1)


def kill_vote():
    """月光巨刃：金屬微光聚集，斬下"""
    x = stage()
    glow = ring([1180, 1765, 2630, 3490], HIT, 0.4, 0.02) * (t(HIT) / HIT)[:, None] ** 2
    put(x, 0, glow)
    put(x, HIT - 0.24, air(0.26, 700, 5200, lambda q: 0.42 * q ** 2, 31, (0.9, -0.2)))
    put(x, HIT, thud(230, 58, 8, 0.9, seed=32), 1.0)
    put(x, HIT, crack(0.3, 1800, 9000, 22, 33), 0.42)
    put(x, HIT, ring([742, 1187, 1911, 2893, 4120], 1.2, 5, 0.09))
    s = band(21); chord(s, 'low', HIT, 'D2 A2 D3', 0.7, 104); s.add('timp', HIT, 'D2', 1, 118)
    return x + s.render(KILL) * 0.55, 0.28


def kill_bite():
    """低吼、撲上來、一口咬下"""
    x = stage(0.09, 40)
    n = t(HIT)
    q = n / HIT
    hz = 74 + 30 * q + 5 * np.sin(2 * np.pi * 6 * n)
    saw = 2 * ((np.cumsum(hz) / SR) % 1) - 1
    rough = 0.55 + 0.45 * np.sign(np.sin(2 * np.pi * np.cumsum(hz * 0.36) / SR))
    raw = saw * filt(rough, 'low', 200) + 0.25 * np.random.default_rng(41).normal(size=len(n))
    voice = sum(g * filt(raw, 'band', b) for g, b in ((1, [180, 420]), (0.8, [560, 900]), (0.35, [1500, 2300])))
    put(x, 0, stereo(np.tanh(voice * 1.6) * (0.12 + 0.88 * q ** 1.6) * np.interp(n, [0, 0.06, HIT - 0.03, HIT], [0, 1, 1, 0]) * 1.1))
    put(x, HIT - 0.2, air(0.22, 400, 2600, lambda v: 0.34 * v ** 2, 42, (-0.8, 0)))
    put(x, HIT, thud(260, 66, 10, 0.8, seed=43), 1.0)
    put(x, HIT, crack(0.07, 1200, 5200, 70, 44), 0.75)
    put(x, HIT + 0.055, crack(0.07, 900, 4200, 80, 45), 0.5)
    for i in range(3):
        put(x, HIT + 0.02 + i * 0.035, air(0.16, 1800, 6500, lambda v: 0.16 * (1 - v) ** 2, 46 + i, (-0.6 + i * 0.5, 0.2 + i * 0.4)))
    return x, 0.18


def kill_shot():
    """扳開擊錘，槍響，回音傳過山谷"""
    x = stage(0.12, 60)
    for at, g in ((0.34, 0.22), (0.47, 0.3)):
        put(x, at, crack(0.04, 1500, 6000, 130, 61), g)
        put(x, at, ring([2100, 3300], 0.09, 45, 0.03))
    boom = crack(0.7, 90, 9000, 13, 62) * 0.62
    put(x, HIT, boom)
    put(x, HIT, crack(0.05, 2500, 12000, 60, 63), 0.7)
    put(x, HIT, thud(300, 55, 7, 1.0, seed=64), 1.0)
    for d, g, top in ((0.33, 0.26, 2200), (0.71, 0.15, 1500), (1.18, 0.09, 1000)):
        put(x, HIT + d, filt(boom, 'low', top), g)
    return x, 0.34


def kill_poison():
    """冒泡、倒抽一口氣、慢慢無力"""
    x = stage(0.1, 80)
    rng = np.random.default_rng(81)
    for at in np.concatenate([rng.uniform(0, 0.85, 15), rng.uniform(1.1, 1.9, 7)]):
        d = rng.uniform(0.05, 0.11)
        n = t(d)
        f = rng.uniform(320, 760) * (1 + 1.3 * n / d)
        put(x, at, stereo(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * n / d) ** 1.5 * rng.uniform(0.03, 0.07), rng.uniform(-0.6, 0.6)))
    n = t(0.34)
    noise = np.random.default_rng(82).normal(size=len(n))
    gasp = sum(g * filt(noise, 'band', b) for g, b in ((1, [650, 1150]), (0.8, [1700, 2600]), (0.35, [3200, 5000])))
    put(x, HIT, stereo(gasp * np.interp(n, [0, 0.03, 0.24, 0.34], [0, 0.7, 1, 0]) * 0.6))
    put(x, HIT, crack(0.16, 500, 3600, 30, 84), 0.6)
    put(x, HIT, thud(210, 60, 9, 0.9, seed=83), 1.0)
    n = t(1.1)
    sink = np.sin(2 * np.pi * np.cumsum(np.interp(n, [0, 1.1], [392, 185]) * (1 + 0.02 * np.sin(2 * np.pi * 7 * n))) / SR)
    put(x, HIT + 0.05, stereo(sink * np.exp(-n * 2.2) * 0.09, -0.2))
    s = band(22); chord(s, 'choir', HIT, 'D4 Eb4 A4', 0.8, 92); chord(s, 'str', HIT, 'D3 G#3', 0.7, 90)
    return x + s.render(KILL) * 0.6, 0.26


SOUNDS = {f.__name__.replace('_', '-'): f for f in (
    tap, confirm, cancel, click, join, leave, message, title, deal, nightfall, beat, vision, dawn, vote_open, tick, hurry,
    reveal, out, swap, arrow, win_village, win_wolf, win_scapegoat, win_none, kill_vote, kill_bite, kill_shot, kill_poison)}
QUIET = {'kill-vote': -2, 'kill-bite': -2, 'kill-shot': -2, 'kill-poison': -2, 'tap': -9, 'click': -10, 'cancel': -8, 'message': -10, 'tick': -8, 'confirm': -7, 'join': -6, 'leave': -9, 'beat': -7, 'title': -5, 'vision': -7, 'swap': -6, 'arrow': -6}


def make(name):
    x, wet = SOUNDS[name]()
    x = filt(reverb(x, wet=wet, seconds=min(2.4, 0.4 + len(x) / SR * 0.5)), 'high', 40)
    if name.startswith('kill'):  # 壓平尖峰，手機喇叭才有份量
        x = np.tanh(x * 1.8 / np.abs(x).max())
    long = len(x) > 2.3 * SR
    save(fade_out(x, min(0.8, len(x) / SR * 0.3)), f'{sys.argv[1]}/{name}.mp3', peak=QUIET.get(name, -3), kbps=64 if long else 48, mono=not long)


if __name__ == '__main__':  # 後面可以只列要重做的名稱
    with ProcessPoolExecutor(4) as pool:
        list(pool.map(make, sys.argv[2:] or SOUNDS))
