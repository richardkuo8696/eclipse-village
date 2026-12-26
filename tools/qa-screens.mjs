// 六種尺寸同房，每個階段截圖並檢查版面：node tools/qa-screens.mjs <截圖資料夾> [加幾個電腦]
import { SIZES, audit, button, count, create, get, join, openLab, playOut, press, sameResult, shot, sleep } from './qa-lib.mjs';

const dir = process.argv[2] ?? '/tmp/qa';
const lab = await openLab({ fps: 4, shots: dir });
const players = [];
for (const [name, size] of Object.entries(SIZES)) players.push(await lab.player(name, size));
const found = new Map();
let n = 0;
const snap = async (tag, who = players) => {
  const id = String(n++).padStart(2, '0');
  await Promise.all(who.map(async (p) => {
    for (const line of await audit(p)) { const k = `${p.name}｜${line}`; found.set(k, [...(found.get(k) ?? []), tag]); }
    await shot(p, `${dir}/${id}-${tag}-${p.name}.png`);
  }));
  console.log('截圖', tag);
};
try {
  await snap('首頁');
  const code = await create(players[0]);
  for (const p of players.slice(1)) {
    try { await join(p, code); } catch (e) { console.log(e.message); await shot(p, `${dir}/加入失敗-${p.name}.png`); await p.page.press('input[aria-label="房號"]', 'Enter'); }
  }
  await Promise.all(players.map((p) => count(p, players.length)));
  for (let i = 1; i <= Number(process.argv[3] ?? 0); i++) { await button(players[0], '加電腦'); await count(players[0], players.length + i); }
  await sleep(2500);
  await snap('大廳');
  for (const [open, tag] of [['邀請', '邀請'], ['設定', '設定']]) { await button(players[0], open); await sleep(700); await snap(tag, [players[0]]); await press(players[0], '.sheet .x'); await sleep(400); }
  await button(players[0], '開始');
  await playOut(players, { onPhase: async (tag) => { await sleep(tag === 'dawn' ? 2500 : 1200); await snap(tag); } });
  for (const [ms, tag] of [[300, '結果一'], [2500, '結果二'], [9000, '結果三']]) { await sleep(ms); await snap(tag); }
  console.log(sameResult((await Promise.all(players.map(get))).map((s) => s.view)) ? '結果一致' : '結果不一致');
} catch (e) { console.log('有問題', e.message); }
for (const [k, tags] of found) console.log(k, '＠', tags.join(' '));
for (const p of players) if (p.trouble) console.log('操作問題', p.name, [...p.trouble].slice(0, 6).join('；'));
console.log([...new Set(lab.problems)].join('\n'));
await lab.close();
process.exit(0);
