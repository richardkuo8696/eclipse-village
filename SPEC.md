# 月蝕村共用規格

原創遊戲。玩法是「一個夜晚、身分會被換走、天亮投票」，名稱、角色、美術、文字、音效全部自己做，不使用任何市售桌遊的名稱、插圖或規則書文字。

產品原則（來自 Richard）：
- 像走進一座真實有立體感的 3D 卡通村莊，不是坐在牌桌前看牌。不要方塊積木感。
- 每個畫面只有少數幾個大按鈕，一眼就懂。說明文字越少越好，用圖示和動畫代替。
- 1 人到 12 人都好玩，人少時由電腦玩家補位。
- 可遠端連線、語音、文字、語音訊息。
- 美術風格由 Richard 看過樣張後選定，選定前都做成可替換。

## 分工

每個工作只改自己的資料夾，在自己的分支工作，完成一段就推上去。整合工作負責合併到 `main`。不要改別人的資料夾，要改介面先傳訊息給整合工作。

| 工作 | 資料夾 | 分支 |
| --- | --- | --- |
| 規則、模式、引擎、電腦玩家 | `src/engine/` `test/engine/` | `engine` |
| 角色與場景美術 | `src/art/` `docs/assets/` | `art` |
| 介面與 3D 村莊 | `src/ui/` `src/scene/` `test/ui/` | `ui` |
| 連線、語音、文字 | `src/net/` `test/net/` | `net` |
| 操作與新手引導 | `src/guide/` | `guide` |
| 整合 | `src/app/` `src/shared/` `tools/` `docs/` 其餘檔案、`package.json` | `main` |

- `docs/app.js`、`docs/app.css` 是打包產物，只有整合工作提交。
- 程式是 ES module，用 esbuild 打包，可以直接 `import * as THREE from 'three'`。已安裝：three、peerjs、preact、htm、qrcode-generator。需要新套件請告訴整合工作。
- 發布位置是 GitHub Pages 的 `/eclipse-village/`，資源一律用相對路徑 `./assets/...`。
- 目標裝置：手機直式（390×844）到桌面。手機要順，`docs/assets/` 總量不超過 15 MB，首次載入不超過 6 MB。
- 素材只用自己做的、AI 生成的或 CC0，並記在 `docs/assets/CREDITS.md`。

## 代號

角色與名稱、能力短句在 [`src/shared/roles.js`](src/shared/roles.js)，月相在 [`src/shared/moons.js`](src/shared/moons.js)。畫面上的名稱一律從這裡讀，不要各自寫死。

- 角色：`werewolf hushwolf minion seer thief trickster drunk insomniac twins hunter villager scapegoat bellringer alchemist rooster mayor`
- 陣營：`village wolf scapegoat`
- 月相：`calm bright mirror swift blood twinfires`
- 階段：`deal → night → dawn → day → vote → result`
- 目標代號：玩家 `p:<玩家 id>`，底牌（畫面上叫月石）`c:0` `c:1` `c:2`

## 引擎 `src/engine/index.js`

純邏輯，不碰 DOM、網路、計時器。時間由外部傳入毫秒。只在房主端執行。

```js
export const MODES;  // { [modeId]: { name, line, minPlayers, maxPlayers } }
export function createGame({ players: [{ id, name, isBot }], mode, moon, seed }); // moon 可為 'random'
game.start(now);
game.act(playerId, action, now);   // 回傳 { ok, error? }
game.tick(now);                    // 推進階段、讓電腦玩家行動。整合端每 250 ms 呼叫
game.viewFor(playerId, now);       // 只含該玩家可以知道的資料
game.serialize(); restoreGame(json); // 房主重新整理頁面後接續
```

夜晚是所有人同時操作，再由引擎依固定順序結算。

### action

```js
{ type: 'pick', targets: ['p:abc'] }    // 回應 view.prompt；夜晚技能、直覺、投票都用這個
{ type: 'skip' }                        // prompt.canSkip 時
{ type: 'ready' }                       // 白天想提早投票
{ type: 'say', text }
{ type: 'whisper', to, text }
{ type: 'clip', clipId, ms, to? }       // 語音訊息，聲音內容由連線層傳，引擎只記錄
{ type: 'claim', role, target?, result? } // 一鍵宣稱身分或查驗結果
```

### view

```js
{
  phase, now, endsAt, mode, moon,
  me: { id, role, team, mission? },      // role 是自己以為的身分，被換走不會提示
  deck: ['werewolf', ...],                // 本局所有身分，公開資訊
  players: [{ id, name, isBot,
    known: roleId | null,                 // 這位觀看者私下知道的身分
    claim: roleId | null,                 // 公開宣稱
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

`log` 只給該玩家聽得到的內容。別人的悄悄話只給 `from` 和 `to`，不給 `text`。

## 連線 `src/net/index.js`

星狀：房主的瀏覽器是裁判，其他人只和房主交換資料。語音是玩家之間直接連。預設用 PeerJS 公用服務，伺服器位址要可由參數帶入，測試時用本機的 `peer` 套件。

```js
createRoom({ name, peerOptions? }) → Promise<Session>   // 房號 5 碼，避開易混字元
joinRoom({ code, name, peerOptions? }) → Promise<Session>

session = { code, selfId, isHost, on(event, fn), leave(),
  send(toId, type, data),   // 房主用
  broadcast(type, data),    // 房主用
  sendHost(type, data) }    // 玩家用；房主自己呼叫時直接回到本機
// 事件：'join' {id,name}（房主端）、'drop' {id}、'message' {from,type,data}、'status' 'connecting'|'online'|'reconnecting'|'lost'
// 玩家 id 在同一台裝置重新整理後要維持不變，斷線自動重連。

createVoice(session) → { start(), stop(), setPeers([ids]), setPolicy({ canSpeak, audience:[ids] }), on('levels', fn), on('state', fn) }
createClipRecorder() → { start(), stop() → Promise<{ clipId, mime, data, ms }>, play(clip) }  // 最長 15 秒
speak(text, { voiceSeed })  // 用裝置內建中文語音唸出訊息
```

`canSpeak` 為 false 時麥克風必須真的停送，不能只改圖示。`audience` 以外的人的聲音必須靜音。

## 介面 `src/ui/index.js`

```js
createUI({ root, dispatch }) → { render(state), anchorOf(target) → {x,y,visible}|null, destroy() }
```

介面不存遊戲狀態，也不寫角色規則；可以點誰、點幾個完全照 `view.prompt`。

```js
state = {
  room: null | { code, me, hostId, players: [{ id, name, isBot, connected }], mode, moon, invite },
  view: null | 引擎的 view,
  lobbyLog: [{ id, at, from, text }],
  voice: { mic, denied, levels: { id: 0..1 } },
  recording: false,
  net: { status, error? }
}
```

dispatch 事件：

```js
{ type: 'solo' }                    // 立刻和電腦玩
{ type: 'create', name } { type: 'join', name, code } { type: 'leave' }
{ type: 'addBot' } { type: 'removeBot', id } { type: 'settings', mode, moon } { type: 'start' } { type: 'again' }
{ type: 'act', action }             // 原樣交給引擎
{ type: 'mic', on } { type: 'clipStart' } { type: 'clipStop', to? } { type: 'playClip', clipId }
{ type: 'chat', text } { type: 'whisper', to, text }
{ type: 'guide' }
```

3D 場景在 `src/scene/`，由介面工作負責：廣場、營火、玩家角色圍坐、可點選角色與月石、日夜與月蝕、換身分動畫、結果揭曉。鏡頭要讓自己和所有玩家在直式手機上都看得到。

美術替換點集中在 `src/scene/theme.js`（圖片、模型、燈光、霧）和 `src/art/theme.css`（顏色、字體的 CSS 變數）。

## 引導 `src/guide/index.js`

```js
createGuide({ root, ui, dispatch }) → { update(state), start(), stop() }
```

- 介面的主要按鈕都有 `data-guide`：`solo create join invite start mic chat clip ready guide again`。3D 目標用 `ui.anchorOf('p:abc')` 取得螢幕位置。
- 首次遊玩自動出現，隨時可跳過，看過就不再出現（localStorage）。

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
