# 月夜奇幻角色產生器
- a/roles.js：16 個角色（SPEC）與 12 個玩家造型（AVATARS）。狼人、預言家、獵人在 a/anime.js。配色在 a/dirs.js 的 A。
- 先 `npm i`。模型：`bash gl.sh werewolf,avatar-0`，輸出到 glb/。插圖：`bash par.sh werewolf P 768 1152 fin page2`（P 全身透明、G 頭像），再跑 fin.py 轉成 webp。首頁圖：`PG=page node shoota.mjs A X 1920 1080 fin`。
- 使用前把模型放進 vrm/，那是 VRoid 測試版範例（CC0），來源 github.com/madjin/vrm-samples 的 vroid/beta。
