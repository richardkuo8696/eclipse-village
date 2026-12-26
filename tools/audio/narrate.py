"""夜晚旁白，用開源的 Kokoro v1.1-zh（Apache 2.0）在本機產生。
執行：KOKORO=<模型資料夾> python tools/audio/narrate.py docs/assets/audio 聲音編號 [檔名前綴]
台詞對所有人都一樣，不能出現任何人的角色或行動。"""
import os, sys
import numpy as np
import sherpa_onnx as s
from scipy.signal import resample_poly
from synth import filt, reverb, save, stereo

LINES = {
    'deal': '看看你是誰。', 'open': '天黑了，夜晚開始。',
    'tap': '大家一起，點一下。', 'tap-more': '再來一次，點一下。', 'tap-lamp': '點一個人，送他一盞燈。',
    'look': '看看結果。', 'dawn': '天亮了。', 'dawn-lamp': '天亮了，看誰收到燈。', 'day': '誰是狼？大家開始討論。', 'hurry': '剩下三十秒。',
    'vote': '投票了，點一個人。', 'result': '投票結束，真相揭曉。',
    # 多夜玩法。出局的人已經翻牌，但角色可由房主改名，所以不唸名稱
    'night-again': '天黑了，大家一起點一下。', 'dawn-out': '天亮了，昨晚有人出局。', 'dawn-safe': '天亮了，昨晚大家都平安。',
    'verdict-out': '投票結束，有人出局。', 'verdict-none': '投票結束，沒有人出局。',
    'shot': '出局的人，可以帶走一個人。', 'shot-out': '又有一個人出局。', 'shot-none': '沒有人被帶走。', 'finish': '遊戲結束，真相揭曉。',
    'village': '村民贏了！', 'wolf': '狼人贏了！', 'scapegoat': '騙過全村的人，贏了！', 'none': '沒有人贏。', 'many': '不只一邊贏了！',
    # 開場教學動畫，只由 audio.demo() 播放
    'intro-open': '村子裡，有人是狼人。', 'intro-card': '每個人都有一個祕密身分，只有自己看得到。', 'intro-tap': '天黑了。照畫面說的，點一個人。',
    'intro-look': '點了他，就看到，他是狼人！', 'intro-swap': '小心！身分會被偷偷換走。', 'intro-talk': '天亮了。大家一起討論，誰是狼人？',
    'intro-vote': '投票。點現在是狼人的那個人。', 'intro-end': '投中狼人，村民就贏了！',
    'intro-l-open': '狼人殺，要玩好幾個晚上。', 'intro-l-wolf': '晚上，狼人會偷偷咬一個人。', 'intro-l-help': '其他人在夜裡，用自己的能力幫忙。',
    'intro-l-dawn': '天亮了，有人出局。', 'intro-l-talk': '大家一起討論，誰是狼人？', 'intro-l-vote': '投票。票最多的人出局。',
    'intro-l-again': '然後又天黑了，再來一夜。', 'intro-l-end': '狼人全部出局，村民贏了！', 'intro-l-lose': '狼人和其他人一樣多，狼人贏了！',
}

if __name__ == '__main__':
    out, sid, prefix = sys.argv[1], int(sys.argv[2]), (sys.argv[3:] or ['say-'])[0]
    d = os.environ['KOKORO'].rstrip('/') + '/'
    tts = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(num_threads=2, kokoro=s.OfflineTtsKokoroModelConfig(
        model=d + 'model.onnx', voices=d + 'voices.bin', tokens=d + 'tokens.txt', data_dir=d + 'espeak-ng-data',
        dict_dir=d + 'dict', lexicon=f'{d}lexicon-us-en.txt,{d}lexicon-zh.txt'))))
    only = sys.argv[4:]  # 只重錄這幾句；留空就全部
    for name, text in LINES.items():
        if only and name not in only:
            continue
        a = tts.generate(text, sid=sid, speed=0.88)
        x = resample_poly(np.array(a.samples), 44100, a.sample_rate)
        loud = np.flatnonzero(np.abs(x) > 0.012)
        x = np.pad(x[max(0, loud[0] - 900): loud[-1] + 3000], (0, 12000))
        x = reverb(filt(stereo(x), 'high', 80), seconds=1.1, wet=0.12)
        save(x, f'{out}/{prefix}{name}.mp3', lufs=-17, rate=24000, kbps=48, mono=True)
        print(name, round(len(x) / 44100, 2), text)
