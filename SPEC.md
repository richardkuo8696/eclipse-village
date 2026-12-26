# 月蝕村共用規格

原創遊戲。玩法是「一個夜晚、身分會被換走、天亮投票」，遊戲名稱、美術、說明文字、音效全部自己做，不使用任何市售桌遊的插圖或規則書文字。

產品原則（來自 Richard）：
- 像走進一座真實有立體感的 3D 卡通村莊，不是坐在牌桌前看牌。不要方塊積木感。
- 每個畫面只有少數幾個大按鈕，一眼就懂。以圖示和動畫為主，每個圖示旁配一句短中文。角色專屬的文字只能出現在「按住才看」裡面，公開畫面的說明對所有人必須是同一句。
- 1 人到 12 人都好玩，人少時由電腦玩家補位。
- 可遠端連線、語音、文字、語音訊息。
- 美術風格由 Richard 看過樣張後選定，選定前都做成可替換。

## 同桌遊玩（必守）

大家可能坐在同一個房間，各拿一支手機玩。旁人從動作、時間、聲音和螢幕亮光，都不能看出誰是什麼角色。

- 每個階段每個人都有事做。`deal night dawn day vote` 任何時刻，每位真人的 `view.prompt` 都不是 `null`，或者畫面有同樣份量的操作。
- 夜晚所有人的點選次數相同。沒有技能的人做「直覺」：猜誰是狼。只需要一個目標的角色也補一次直覺，讓總次數一致。
- 每一拍全員都點完才一起進下一拍，不能只有某些角色提早結束。等待的人看到的畫面和操作中的人一樣亮、一樣在動。
- 夜晚不震動、不播放和個人角色有關的聲音，也不唸出角色名稱。
- 版面、顏色和亮度不因陣營改變。狼人畫面不能變紅。
- 身分和夜晚得到的資訊，每個人在同一時間、用同樣的「按住才看」動作查看，放開就蓋住。
- 選中與結果的動畫，對所有角色長度相同。
- 房間設定 `together: true`（同桌）時，通話和鏡頭預設關閉，旁白和音樂只由房主的裝置播放。

## 分工

每個工作只改自己的資料夾，在自己的分支工作，完成一段就推上去。整合工作負責合併到 `main`。不要改別人的資料夾，要改介面先傳訊息給整合工作。

| 工作 | 資料夾 | 分支 |
| --- | --- | --- |
| 規則、模式、引擎、電腦玩家 | `src/engine/` `test/engine/` | `engine` |
| 角色與場景美術 | `src/art/` `docs/assets/` | `art` |
| 介面與 3D 村莊 | `src/ui/` `src/scene/` `test/ui/` | `ui` |
| 連線、語音、文字 | `src/net/` `test/net/` | `net` |
| 操作與新手引導 | `src/guide/` | `guide` |
| 音樂、音效、旁白 | `src/audio/` `test/audio/` `tools/audio/` `docs/assets/audio/` | `audio` |
| 整合 | `src/app/` `src/shared/` `tools/` `docs/` 其餘檔案、`package.json` | `main` |

- `docs/app.js`、`docs/app.css` 是打包產物，只有整合工作提交。
- 程式是 ES module，用 esbuild 打包，可以直接 `import * as THREE from 'three'`。已安裝：three、peerjs、preact、htm、qrcode-generator。需要新套件請告訴整合工作。
- 發布位置是 GitHub Pages 的 `/eclipse-village/`，資源一律用相對路徑 `./assets/...`。
- 目標裝置：手機、平板、電腦都要能玩，也能混在同一個房間。驗收尺寸：手機直式 390×844 與 320×568、手機橫式 844×390、平板 820×1180 與 1180×820、電腦 1440×900。觸控和滑鼠都要能完成所有操作，旋轉螢幕不能中斷遊戲。
- 需支援 iOS Safari、Android Chrome、桌面 Chrome / Edge / Safari / Firefox。手機要順，`docs/assets/` 總量不超過 15 MB，首次載入不超過 6 MB。
- 素材只用自己做的、AI 生成的或 CC0，並記在 `docs/assets/CREDITS.md`。

## 代號

角色與名稱、能力短句在 [`src/shared/roles.js`](src/shared/roles.js)，月相在 [`src/shared/moons.js`](src/shared/moons.js)。畫面上的名稱一律從這裡讀，不要各自寫死。

命名原則：經典角色的名稱依 Richard 指定，必須和《一夜終極狼人》繁體中文版一模一樣：狼人、爪牙（`minion`）、預言家（`seer`）、強盜（`thief`）、搗蛋鬼（`trickster`）、酒鬼（`drunk`）、失眠者（`insomniac`）、守夜人（`twins`）、獵人、村民、皮匠（`scapegoat`）。噤聲狼、聽鐘人、煉金師、報曉雞、鎮長是我們新增的角色。女巫和守衛是一般狼人殺的角色，只用在多夜玩法。

- 角色：`werewolf hushwolf minion seer thief trickster drunk insomniac twins hunter villager scapegoat bellringer alchemist rooster mayor witch guard`（最後兩個只在多夜玩法出現）
- 陣營：`village wolf scapegoat`
- 月相：`calm bright mirror swift blood twinfires`
- 階段：`deal → night → dawn → day → vote → result`
- 目標代號：玩家 `p:<玩家 id>`，底牌（畫面上叫月石）`c:0` `c:1` `c:2`

房主可以自己輸入角色稱呼（最多 6 字）。欄位預設空白，用原本名稱當提示文字，不提供任何預設套組。整合程式會改寫 `ROLES[id].name`、記在房主裝置並同步給全房間，所以名稱要在使用當下讀取，不要在載入時存成常數。

## 引擎 `src/engine/index.js`

純邏輯，不碰 DOM、網路、計時器。時間由外部傳入毫秒。只在房主端執行。

```js
export const MODES;  // { [modeId]: { name, line, minPlayers, maxPlayers } }
export function createGame({ players: [{ id, name, isBot }], mode, moon, seed, scores, pace, talk, lesson }); // moon 可為 'random'
game.start(now);
game.act(playerId, action, now);   // 回傳 { ok, error? }
game.tick(now);                    // 推進階段、讓電腦玩家行動。整合端每 250 ms 呼叫
game.setBot(id, isBot, now);       // 真人斷線由電腦代打，回來後交還
game.viewFor(playerId, now);       // 只含該玩家可以知道的資料
game.serialize(); // 搭配匯出的 restoreGame(json)， 房主重新整理頁面後接續
```

`createGame` 另有兩個選項：

- `pace: 'timed' | 'wait'`。`timed`（連線）有倒數。`wait`（自己玩）等真人做完才往下，`endsAt` 是 `null`，只有給了 `talk` 的討論階段會倒數。
- `talk: 秒數`。討論多久。自己玩可選 3 或 5 分鐘，預設 5 分鐘，按「投票」可提早結束。
- `lesson: 玩家代號`。第一課：固定新手玩法、平靜月，該玩家一定是預言家，其他人之中一定有狼，夜晚只有一拍。

夜晚是所有人同步的幾拍，拍數看 `view.step.total`，再由引擎依固定順序結算：

1. 入夜（`open`），每人都收到一則揭示。
2. 每一拍（`tap`）每人剛好點一下，最長 30 秒，全員點完就一起結束。每拍後（`vision`）所有人同時看結果。
3. 每人每拍都有一則 reveal。沒有情報的人收到 `kind: 'calm'`，動畫長度相同。
4. 新手玩法（`first`）只有一拍，牌組有搗蛋鬼（6 人以上）才有兩拍。沒有技能可用的人猜誰是狼，沒有送燈，`lanterns` 一律 `null`。
5. 其他玩法三拍：前兩拍是技能或直覺，第三拍所有人各送一盞燈，天亮公開每人收到幾盞，不公開是誰送的。

`deal`、`open`、`vision`、`dawn` 是只看不選的階段，`view.next` 不是 `null`。真人都送出 `{ type: 'next' }` 就立刻往下，電腦和斷線的人不用等。`timed` 的上限是 `deal` 45 秒，其餘 20 秒。

`vision` 時 `prompt.picked` 是剛才選的目標，`prompt.did` 是剛才做的能力代號，可寫「你猜小鹿是狼人」。

夜晚的 prompt 一律 `min = max = 1`、`canSkip = true`。預言家點一顆月石會看到兩顆。

實際輸出的 view 範例：[`src/engine/samples.json`](src/engine/samples.json)。`prompt.ability` 是 `look` 時 `max` 為 0，代表按住看牌；夜晚能力代號見 `src/engine/abilities.js`。`result.winners` 可能是空陣列（沒有人贏）。

### 多夜玩法（`mode: 'long'`，名稱「狼人殺」）

`MODES.long.long === true`。6 到 12 人，每人一張牌，不換牌、沒有月石、沒有月相。規則在 `src/engine/long.js`，動作和 view 沿用上面的格式。範例：[`src/engine/samples-long.json`](src/engine/samples-long.json)。

規則：
- 角色：狼人、預言家、獵人、村民；8 人起有女巫（`witch`），10 人起有守衛（`guard`）。
- 第一晚是平安夜，不會有人出局。預言家可以查人，查到的是「好人」或「狼人」，不是確切角色。
- 第二晚起，狼人每晚咬一個人（多數決，同票時真人優先）。守衛守一個人，不能連續守同一人。女巫知道誰被咬：點他就是用解藥，點別人就是下毒，兩瓶各一次，一晚最多用一瓶。守衛和女巫都不能選自己。
- 白天投票，最高票出局；同票或「不投人」一樣多就沒有人出局。
- 出局立刻翻牌公開身分。獵人出局可以帶走一人，被毒則不行。
- 狼人全部出局，村民贏；狼人的人數追上其他人，狼人贏。

階段：`deal → night → dawn → day → vote → verdict → night → … → result`。勝負可能在 `dawn` 或 `verdict` 之後出現。
- `night` 只有第一晚有 `open`。每晚一或兩拍，看 `step.total`；第二拍是女巫用藥的時間，其他人猜誰會被投出去。
- `verdict` 是新階段：公布投票結果和出局的人。
- `dawn` 和 `verdict` 時，若獵人出局，會接著 `step: { kind: 'shot', by }`（獵人的 `prompt.ability` 是 `shoot`，其他人等待，`view.next` 是 `null`），再到 `step: { kind: 'after' }`（`long.news` 是被帶走的人）。平常 `step` 是 `null`。

多出來的 view 欄位：

```js
long: {
  round,                    // 第幾夜、第幾天，從 1 開始
  left,                     // 還在場幾人
  news: [playerId],         // 剛剛出局的人，dawn 和 verdict 用
  vote: null | { round, votes: { id: target }, tally, peace, out }, // verdict 和 result 才有
  canRush, rush,            // 真人都出局時可以送 { type: 'rush' } 直接看結局
  potions: null | { heal, poison }, // 只有女巫看得到還剩哪瓶
},
me.out, players[].out: null | { round, by: 'night' | 'vote' | 'shot', role },
me.told,                    // 今天已經宣稱過
players[].side: null | 'good' | 'wolf',  // 預言家私下查到的
prompt.mates: { wolfId: target },        // ability 'bite'：同伴目前點了誰，屬於秘密
prompt.victim, prompt.heal, prompt.poison, // ability 'potion'：誰被咬、哪瓶能用
comms.ghost                 // true：出局的人說話，只有其他出局的人看得到
```

- 新的能力代號：`bite`（咬）、`guard`（守）、`potion`（用藥）、`shoot`（開槍）。女巫下毒後不能反悔，畫面要清楚寫「點誰就是毒誰」，並提供不用藥的按鈕（`skip`）。
- 新的 reveal：`bite`、`victim`、`potion`（`value: 'heal' | 'poison'`）。`see` 的 `value` 是 `'good' | 'wolf'`，沒有 `roles`。
- `view.pool` 是空陣列，`lanterns`、`fire` 是 `null`。
- 宣稱的 `result`：預言家 `'good' | 'wolf'`，女巫 `'heal' | 'poison'`。
- `result` 多了 `round`、`last`（最後一刻出局的人）、`history: [{ round, night: [id], vote, shot }]`；`out` 是整局所有出局的人；最後不是投票結束時 `votes` 是空物件。

出局的人：`players[].known` 看得到所有人的身分，每晚第一拍可以猜誰會被投出去，並和其他出局的人打字。沒有人會等他們。同桌時，這些身分一樣要按住才看得到。

### action

```js
{ type: 'pick', targets: ['p:abc'] }    // 回應 view.prompt；夜晚技能、直覺、投票都用這個
{ type: 'skip' }                        // prompt.canSkip 時
{ type: 'next' }                        // view.next 不是 null 時，看完了
{ type: 'ready' }                       // 白天想提早投票
{ type: 'say', text }
{ type: 'whisper', to, text }
{ type: 'clip', clipId, ms, to? }       // 語音訊息，聲音內容由連線層傳，引擎只記錄
{ type: 'claim', role, targets?, result? } // 一鍵宣稱。result 是角色、角色陣列、'same'|'different' 或數字
{ type: 'point', target }                 // 白天公開指著誰，被噤聲的人也能用
```

### view

```js
{
  phase, now, endsAt, mode, moon,          // endsAt 在沒有倒數時是 null
  pace, lesson,                           // lesson 為 true 代表這位觀看者正在上第一課
  next: null | { done, waiting },         // waiting 是還沒按「看完了」的真人數
  step: null | { index, total, kind: 'open' | 'tap' | 'vision' }, // 夜晚的小段，此時 endsAt 是這一小段的結束時間
  me: { id, role, team, mission?, truth },      // role 是自己以為的身分，被換走不會提示
  deck: ['werewolf', ...],                // 本局所有身分，公開資訊
  players: [{ id, name, isBot,
    known: roleId | null,                 // 這位觀看者私下知道的身分
    claim: roleId | null,                 // 公開宣稱
    lanterns,                             // 天亮後公開的燈數，新手玩法是 null
    point: playerId | null,               // 白天公開指著誰
    silenced, ready, voted, fire: 0 | 1 | null }],
  pool: [{ target: 'c:0', known: roleId | null }],
  prompt: null | { ability, targets: ['p:..'], min, max, canSkip, done },
  reveals: [{ kind, targets, role?, value? }], // 今晚得到的資訊，介面播動畫用
  comms: { canText, canVoice, audience: [playerId], whispersLeft },
  log: [{ id, at, from, kind: 'say' | 'whisper' | 'clip' | 'claim' | 'system', text?, to?, clipId?, ms?, role?, target? }],
  result: null | { winners: [team], out: [playerId], votes: { id: target },
    final: { id: roleId }, pool: [roleId], swaps: [{ by, a, b }], scores: { id: n }, awards: [] }
}
```

`me.truth` 是現成的誠實宣稱，可做成一鍵分享。投票可以選 `'peace'`，表示今天不投任何人。

`log` 只給該玩家聽得到的內容。別人的悄悄話只給 `from` 和 `to`，不給 `text`。

## 連線 `src/net/index.js`

星狀：房主的瀏覽器是裁判，其他人只和房主交換資料。語音是玩家之間直接連。預設用 PeerJS 公用服務，伺服器位址要可由參數帶入，測試時用本機的 `peer` 套件。

```js
createRoom({ name, profile, peerOptions? }) joinRoom({ code, name, profile, peerOptions? }) restoreRoom()
inviteLink(code) codeFromUrl()

room = { code, me, isHost, players: [{ id, name, profile, online, isBot, isHost, voice }],
  now(),                        // 房主時鐘，倒數一律用它
  sendAction(action),           // → { ok, error }
  sendChat({ text, to }),       // 只用在大廳。遊戲中的對話走 sendAction 的 say / whisper / claim
  sendClip(...), setProfile(), leave(), on(event, fn),
  settings, clips, voice, video }
// 事件：players view chat clip status settings comms closed

// 房主專用
room.onAction((playerId, action) => result)
room.setViewProvider((id) => game.viewFor(id, now)); room.pushViews()
room.setLocked(true); room.addBot(); room.removePlayer(id); room.saveState(json)
room.setSettings({ mode, moon, together })   // 同步給所有人
room.setComms({ voice, video, chat, whisper, silenced: [ids], groups: [[ids], [ids]] })

room.voice = { join(), leave(), setMuted(b), setVolume(id, 0..1), resume(), on('speaking' | 'blocked', fn) }
room.video = { start(), stop(), flip(), active, self, streams: { id: MediaStream }, on('streams' | 'state', fn) }
createClipRecorder() → { start(), stop() → Promise<{ clipId, mime, data, ms }>, play(clip) }  // 最長 15 秒
speak(text, { voiceSeed })      // 用裝置內建中文語音唸出訊息
```

`together` 變成 true 時，所有人的通話和鏡頭自動關掉，之後仍可手動開啟。`sendClip` 會先問引擎能不能送。錯誤代碼的中文在 `ERROR_TEXT`。

被噤聲時麥克風必須真的停送，不能只改圖示。同組以外的人的聲音必須靜音。遊戲中的對話只有一個來源：`view.log`，這樣電腦玩家也聽得到。

## 介面 `src/ui/index.js`

```js
createUI({ root, dispatch }) → { render(state), anchorOf(target) → { x, y, r } | null, destroy() }
```

介面不存遊戲狀態，也不寫角色規則；可以點誰、點幾個完全照 `view.prompt`。

```js
state = {
  room: null | { code, me, hostId, players: [{ id, name, isBot, connected }], mode, moon, together, invite },
  view: null | 引擎的 view,
  lobbyLog: [{ id, at, from, text }],
  voice: { mic, denied, levels: { id: 0..1 } },
  video: { active, denied, self: MediaStream | null, streams: { id: MediaStream } },
  recording: false,
  sound: { on, musicOn, music, sfx, voice }, // on 是全部聲音，musicOn 只管背景音樂。 音量 0..1，用 { type: 'sound', ...patch } 改
  net: { status: 'idle' | 'connecting' | 'connected' | 'reconnecting' | 'lost', error? }
}
```

dispatch 事件：

```js
{ type: 'solo', name, minutes?, mode? }    // 立刻和電腦玩。mode 是玩法，會記在 state.profile.mode，閃電夜固定討論 1 分鐘。minutes 是討論時間 3 或 5，會記在 state.profile.minutes
{ type: 'create', name } { type: 'join', name, code } { type: 'leave' } { type: 'retry' }
{ type: 'addBot' } { type: 'removeBot', id } { type: 'settings', mode, moon, together } { type: 'roleNames', names: { [roleId]: string } }   // 房主自訂稱呼，整份送出，空白代表預設
{ type: 'start' } { type: 'again' }
{ type: 'act', action }             // 原樣交給引擎
{ type: 'mic', on } { type: 'camera', on } { type: 'flipCamera' } { type: 'clipStart' } { type: 'clipStop', to? } { type: 'playClip', clipId }
{ type: 'chat', text } { type: 'whisper', to, text }
{ type: 'sound', on?, musicOn?, music?, sfx?, voice? } { type: 'sfx', name }   // name: tap confirm cancel click message
{ type: 'guide' }
```

3D 場景在 `src/scene/`，由介面工作負責：廣場、營火、玩家角色圍坐、可點選角色與月石、日夜與月蝕、換身分動畫、結果揭曉。鏡頭要讓自己和所有玩家在直式手機上都看得到。

美術替換點集中在 `src/scene/theme.js`（圖片、模型、燈光、霧）和 `src/art/theme.css`（顏色、字體的 CSS 變數）。

## 引導 `src/guide/index.js`

```js
icon(name)                                   // 角色能力、月相、按鈕的 SVG
createRoleDemo(roleId) → { el, play, pause, destroy }  // 4 秒、沒有文字的能力循環動畫
createPicker({ layer, anchorOf, onCommit })  // 點選層。光圈轉滿就生效，轉滿前再點一次取消
  .update({ prompt, turn, live, labelOf, selected, decoys })  // 每次 render 都可呼叫。投票傳 live: true
  // decoys：看起來相同但點了不會選取的目標，讓夜晚每個角色看到的光圈一樣
createPeek({ layer, anchorOf, onOpen, onClose })       // 按住才看。身分和夜晚結果都用它
createCoach({ layer, anchorOf })             // 手形提示
openBook()                                   // 圖示說明書，公開資訊，每個人看到的都相同
textFor(id)                                  // 圖示的短中文
startPractice({ mount, onDone })             // 約 30 秒的互動教學
```

- 整局只有兩個手勢：點一下選人、按住才看。按住翻開的內容要往手指上方浮起。
- 不自動跳出教學，由 `guide` 按鈕開啟。第一次「自己玩」改為邊玩邊教：整合傳 `lesson: 玩家代號` 給引擎，玩到 `result` 才記為完成，之後不再傳。
- 節奏：「自己玩」傳 `pace: 'wait'`（沒有倒數，等玩家做完才往下），連線傳 `'timed'`。
- 由介面工作在畫面裡使用這些元件。`anchorOf(target)` 由 3D 場景提供，回傳 `{ x, y, r }`（CSS 像素），看不到時回傳 `null`。
- 介面的主要按鈕都有 `data-guide`：`solo create join invite start mic camera chat clip ready guide again`。
- 顏色用 `--ev-` 開頭的 CSS 變數，由 `src/art/theme.css` 定義。

## 美術檔案

| 檔案 | 尺寸 | 說明 |
| --- | --- | --- |
| `docs/assets/roles/<角色代號>.webp` | 768×1152 | 直式 2:3，透明背景，每張 150 KB 以內 |
| `docs/assets/roles/<角色代號>-face.webp` | 256×256 | 頭像 |
| `docs/assets/icons/<角色代號>.svg` | 64×64 viewBox | 單色 `currentColor`，看圖就懂能力 |
| `docs/assets/icons/moon-<月相代號>.svg` | 64×64 | 同上 |
| `docs/assets/bg/home.webp` | 1920×1080 | 首頁與分享縮圖 |
| `docs/assets/models/*.glb` | 每個 500 KB 以內 | 3D 角色與場景物件 |
| `docs/styles/<風格代號>/` | 不限 | 給 Richard 選的樣張，選定後移除 |

已確認可用的 CC0 來源（容器連得到）：
- KayKit 角色（帶 76 個動作，含坐下、歡呼、倒下）：`github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0`，另有 Skeletons、Halloween-Bits、Medieval-Hexagon-Pack。五個角色共用骨架，動畫只需留一份。中世紀六角包的房子偏積木感，不建議直接用。
- Poly Haven：`api.polyhaven.com/files/<名稱>`。例如 `stone_fire_pit`、`wooden_stool_01`、`wine_barrel_01`、`wooden_lantern_01`、`cobblestone_floor_04`、`clay_roof_tiles_02`。
