# 音樂、音效、旁白

```js
import { createAudio } from '../audio/index.js';
const audio = createAudio();
store.subscribe(audio.update);        // 音樂、公開提示、旁白、倒數、壓低音量全部自動處理
audio.play('tap');                    // 操作音效：tap confirm cancel click message
audio.settings;                       // { on, musicOn, music, sfx, voice }，音量 0..1
audio.set({ musicOn: false });        // 只關背景音樂，音量設定會保留；on: false 是全部靜音。都會記在這台裝置
audio.on('settings', (s) => …);
```

`update(state)` 吃的就是 SPEC 裡介面的 `state`，不需要額外事件。瀏覽器要等玩家第一次點畫面後才會出聲，這裡已處理。

## 教學動畫

`audio.demo('say-intro-open')` 或 `audio.demo('nightfall')` 直接播放，不看遊戲階段。可用 `say-` 加上 `LINES`、`INTRO` 的名稱，以及 `PUBLIC` 的音效。新旁白會停掉上一句，`demo(null)` 全部停止。`INTRO` 的檔案到第一次呼叫時才下載。只給首頁的示範用，不要在一局進行中呼叫。

## 不洩漏身分

- `cues.js` 的 `publicPart` 只挑公開資料，後面的程式拿不到 `me`、`prompt`、`reveals`。測試會用 20 局比對 6 位玩家聽到的聲音與時間完全相同。要新增聲音時不要繞過它。
- 同桌（`together: true`）時，音樂、旁白、公開提示只由房主的裝置播放；看身分和夜晚期間，所有裝置都沒有操作音效。
- `play()` 只接受所有角色共用的操作音效。不要替個別能力加聲音。
- 夜晚不倒數。旁白不唸角色名稱，勝利陣營除外（那時已公開）。

## 多夜玩法

- 第二晚起沒有 `open`，天黑的音效和旁白在當晚第一拍播。
- `dawn`、`verdict` 只看 `long.news` 有沒有人，不說是誰、什麼角色。獵人開槍用「出局的人，可以帶走一個人」，因為角色可以改名。
- `long.rush` 快轉時只留夜晚音樂，不播提示，直到 `result`。

## 省電與記憶體

- 音樂以 32 kHz 解碼，同時只留一首（約 13 MB）。關掉聲音或手機切到背景時，整個音訊引擎會暫停。
- 有人說話時音樂降到 22%，通話開著時 50%，錄語音訊息時靜音。

揭曉與擊殺的時間讀 `src/shared/reveal.js`，和畫面共用，不要在這裡另外寫秒數。擊殺音效每段 3.2 秒，0.9 秒命中，改 `KILL` 時音檔也要重做（`tools/audio/sfx.py`）。夜裡出局一律是 `kill-bite`；`kill-poison` 目前不播，因為天亮公開死因會洩漏女巫下毒。

## 重新產生檔案

```sh
apt install fluidsynth musescore-general-soundfont-lossless ffmpeg
pip install numpy scipy mido sherpa-onnx
python tools/audio/music.py docs/assets/audio
python tools/audio/sfx.py docs/assets/audio
KOKORO=<kokoro-multi-lang-v1_1> python tools/audio/narrate.py docs/assets/audio 58   # 58 男聲，30 女聲
```
