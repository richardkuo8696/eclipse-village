// 真人同房完整一局：node tools/qa-rooms.mjs 3 6 12
import { SIZES, button, count, create, get, join, openLab, playOut, sameResult } from './qa-lib.mjs';

let bad = false;
for (const n of process.argv.slice(2).map(Number)) {
  const lab = await openLab({ fps: 3, models: n <= 6 });
  const t0 = Date.now();
  let players = [];
  try {
    const sizes = Object.values(SIZES);
    for (let i = 0; i < n; i++) players.push(await lab.player(`玩家${i + 1}`, n > 6 ? { viewport: { width: 390, height: 700 }, isMobile: true, hasTouch: true } : sizes[i % 6]));
    const code = await create(players[0]);
    for (const p of players.slice(1)) await join(p, code);
    await Promise.all(players.map((p) => count(p, n)));
    await button(players[0], '開始');
    const seen = await playOut(players);
    const views = (await Promise.all(players.map(get))).map((s) => s.view);
    const ok = sameResult(views);
    if (!ok) bad = true;
    console.log(`${n} 人：${ok ? '通過' : '結果不一致'}，${Math.round((Date.now() - t0) / 1000)} 秒，玩法 ${views[0].mode}，月相 ${views[0].moon}，贏家 ${views[0].result.winners.join() || '無'}，階段 ${seen.join(' ')}`);
  } catch (e) {
    bad = true;
    console.log(`${n} 人：有問題，${e.message}`);
    for (const p of players) { const s = await get(p).catch(() => null); console.log('  ', p.name, s?.room?.players.length, s?.view?.phase, JSON.stringify(s?.net)); }
  }
  for (const p of players) if (p.trouble) console.log('  操作問題', p.name, [...p.trouble].join('；'));
  if (lab.problems.length) { bad = true; console.log('  頁面錯誤', [...new Set(lab.problems)].slice(0, 8).join('\n    ')); }
  await lab.close();
}
process.exit(bad ? 1 : 0);
