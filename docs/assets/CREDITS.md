# 素材與元件來源

- AI 去雜音：RNNoise，經由 [@sapphi-red/web-noise-suppressor](https://github.com/sapphi-red/web-noise-suppressor) 0.4.2（MIT）。
- 字體 `fonts/`：Noto Sans TC 700 與 900（900 只留介面用到的字），經由 @fontsource/noto-sans-tc（SIL OFL 1.1，見 fonts/LICENSE.txt）。
- 角色模型 `models/`、插圖 `roles/` 與首頁圖 `bg/`：臉、身體與頭髮以 VRoid 測試版範例模型為底（模型檔內標示 CC0，取自 [madjin/vrm-samples](https://github.com/madjin/vrm-samples) 的 `vroid/beta`），服裝、道具、配色與減面由本專案製作。
- 音樂與音效 `audio/`：本專案原創，樂譜與合成程式在 `tools/audio/`。樂器取樣來自 [MuseScore General](https://musescore.org/en/handbook/3/soundfonts-and-sfz-files) 音源（MIT，部分公有領域或 CC0；S. Christian Collins、Michael Cowgill、Frank Wen 等人）。
- 旁白 `audio/say-*.mp3`：AI 語音，用 [Kokoro v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh)（Apache 2.0）在本機產生，台詞自己寫。

- 身分圖 `roles/`：自己寫程式畫的 SVG，沒有用 AI 生圖，也沒有用外部素材。產生程式在 `src/art/roles-svg/`（`python3 run.py wolf people.mayor` 畫圖，再跑 `python3 pack.py` 轉成 WebP）。
