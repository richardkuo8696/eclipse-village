# 連線層

房主的瀏覽器是裁判，其他人只和房主交換資料。語音和視訊是玩家之間兩兩直連。完整介面以 [SPEC.md](../../SPEC.md) 為準，這裡只記容易踩到的地方。

```js
const room = await createRoom({ name });            // 失敗丟出 NetError，err.message 可直接顯示
const room = await joinRoom({ code, name });
const room = await restoreRoom();                   // 重新整理後呼叫；沒有可回去的房間時是 null
```

所有要求（`sendAction`、`sendChat`、`sendClip`）都回傳 `{ ok, error }`，中文說明在 `ERROR_TEXT[error]`。斷線時送出的要求會先保留，重連後補送，而且只執行一次。

## 狀態

`status` 事件的值是字串，錯誤代碼在 `room.error`：`connected`、`reconnecting`（自動重連中）、`lost`（試了兩分鐘，請玩家按重試，呼叫 `room.retry()`）、`closed`。

`closed` 事件的值是原因代碼，可查 `ERROR_TEXT`；自己按離開時是 `null`。

## 房主

- `setLocked(true)` 開局：新的人進不來，斷線的人保留位子。大廳裡斷線 60 秒會讓出位子。
- `pushViews()` 內容沒變就不送，可以每 250 毫秒呼叫一次。
- `saveState(json)` 之後房主重新整理，從 `room.appState` 取回。房主關掉分頁，該局就會結束。
- `setComms()` 每次都要給完整設定，沒給的欄位回到預設（全部開放）。
- 房主的瀏覽器握有全部底牌，懂技術的房主看得到。適合朋友局。

## 語音與視訊

- `voice.join()`、`video.start()`、`video.flip()` 要在點擊事件裡呼叫。
- 失敗時不丟例外，而是回傳 `{ ok: false, error }`。沒有麥克風權限時是 `{ ok: true, mic: false, error }`，仍可收聽。
- `speaking` 事件的值是所有人目前的音量 `{ id: 0..1 }`。錄音不到半秒時 `stop()` 回傳 `null`。
- `voice` 的 `blocked` 事件代表瀏覽器擋住聲音，下一次點擊時呼叫 `voice.resume()`。
- 噤聲、分組和靜音會把送出的音軌換成無聲音軌，收聽端也會靜音。
- 回音由瀏覽器內建的消除器處理，設定為連遊戲旁白和音效一起消除。雜音由 RNNoise 模型在玩家裝置上處理；模型檔案在 `docs/assets/voice/`，載不到時改用瀏覽器內建的去雜音。
- 多支手機在同一個房間同時開通話，任何單機消除器都處理不了彼此的回音。`setSettings({ together: true })` 會先把所有人的通話和鏡頭關掉；要和遠端朋友通話時，只開其中一支當擴音。
- 視訊上傳總量固定在約 1 Mbps，人越多每一路畫質越低，最多 8 支鏡頭。
- 手機的視訊總量減半、每秒 12 張，超過 5 位觀眾降到 8 張；切到別的 App 會停送。靜音或不能說話時，AI 去雜音會停下來。
- iPhone 不允許網頁調整音量，`setVolume` 在那裡只有 0 有效。

## 連不上的情況

PeerJS 內建的轉接主機已經沒有網域紀錄（2026-12-26 查過），所以預設只用 STUN 找直連路徑。兩邊網路都不允許直連時會接不通，需要轉接伺服器（TURN），由 `peerOptions.config.iceServers` 帶入。

## 測試

- `node --test test/net/*.test.js` 會開真的 Chrome 和本機的配對服務。找不到 Chrome 時用 `CHROME_PATH` 指定。
- `game.test.js` 從畫面按按鈕，並分析每一路收到的音調，確認聽到的是誰、該停送的有沒有停送。
- `LIVE_URL=https://richardkuo8696.github.io/eclipse-village/ node --test test/net/game.test.js` 改測正式網址和公用配對服務。
