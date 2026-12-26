// 加入、設定同步、再玩一局、斷線與接手：node tools/qa-flow.mjs <截圖資料夾> [join settings drop]
import { button, count, create, get, join, named, openLab, playOut, press, sameResult, shot, sleep, turn, until } from './qa-lib.mjs';

const dir = process.argv[2] ?? '/tmp/qa/flow';
const only = process.argv.slice(3);
const report = [];
const check = (what, ok, note = '') => { report.push([what, ok]); console.log(`${ok ? '通過' : '有問題'}｜${what}${note ? `｜${note}` : ''}`); };
const toast = async (p) => { try { await p.page.waitForSelector('.toast', { timeout: 20000 }); return await p.page.textContent('.toast'); } catch { return '（沒有提示）'; } };
const seesPhase = (p, phase, ms = 60000) => until(p, (x) => window.__game.store.get().view?.phase === x, phase, ms, phase);
const text = (p) => p.page.evaluate(() => document.getElementById('ui').innerText.replace(/\s+/g, ' ').slice(0, 300));

async function run(name, fn) {
  if (only.length && !only.includes(name)) return;
  const lab = await openLab({ fps: 4, models: false, shots: dir });
  try { await fn(lab); } catch (e) { check(`${name} 測試中斷`, false, e.message); }
  if (lab.problems.filter((x) => !x.includes('.glb')).length) check(`${name} 沒有頁面錯誤`, false, [...new Set(lab.problems)].join(' / '));
  await lab.close();
}

await run('join', async (lab) => {
  const host = await lab.player('房主');
  const code = await create(host);
  await button(host, '邀請'); await sleep(800);
  await shot(host, `${dir}/qr.png`);
  await press(host, 'button', { text: '複製連結' });
  await sleep(300);
  const link = await host.page.evaluate(() => navigator.clipboard.readText());
  check('複製的邀請連結含房號', link.endsWith(`#${code}`), link);
  await press(host, '.sheet .x');

  const byLink = await lab.player('連結', undefined, `#${code}`);
  check('打開連結只看到「進村」大按鈕', (await text(byLink)).includes('朋友在等你'));
  await named(byLink); await button(byLink, '進村'); await count(byLink, 2);
  check('用連結加入', true);
  const typed = await lab.player('房號');
  await join(typed, code.toLowerCase()); await count(typed, 3);
  check('用小寫房號加入', true);

  const wrong = await lab.player('打錯');
  await join(wrong, code === 'ZZZZZ' ? 'YYYYY' : 'ZZZZZ');
  let msg = await toast(wrong); check('房號不存在的提示', msg.includes('找不到'), msg);
  await shot(wrong, `${dir}/wrong.png`);
  const short = await lab.player('太短');
  await join(short, 'AB'); msg = await toast(short); check('房號太短的提示', msg.includes('找不到'), msg);

  for (let i = 0; i < 9; i++) { await button(host, '加電腦'); await count(host, 4 + i); }
  await count(typed, 12);
  check('加電腦到 12 人，來賓同步看到', true);
  const late = await lab.player('第十三');
  await join(late, code); msg = await toast(late); check('房滿的提示', msg.includes('滿'), msg);
  await button(byLink, '離開'); await count(host, 11);
  check('有人按離開後讓出位子', true);
  await button(host, '開始'); await seesPhase(typed, 'deal');
  const mid = await lab.player('中途');
  await join(mid, code); msg = await toast(mid); check('遊戲中途加入的提示', msg.includes('已經開始'), msg);
  await shot(mid, `${dir}/mid.png`);
});

await run('settings', async (lab) => {
  const host = await lab.player('房主');
  const code = await create(host);
  const [a, b] = [await lab.player('甲'), await lab.player('乙')];
  await join(a, code); await join(b, code); await Promise.all([host, a, b].map((p) => count(p, 3)));
  await button(host, '加電腦'); await Promise.all([a, b].map((p) => count(p, 4)));
  check('加電腦同步', true);
  const bot = (await get(host)).room.players.find((p) => p.isBot);
  await sleep(1500);
  const at = await host.page.evaluate((id) => { const r = document.querySelector(`.tag[data-id="${id}"] .nm`).getBoundingClientRect(); return [r.x + r.width / 2, r.bottom + 45]; }, bot.id);
  await host.page.mouse.click(...at); await sleep(600);
  await shot(host, `${dir}/kick.png`);
  await button(host, '移除', { wait: 4000 }).then(() => Promise.all([a, b].map((p) => count(p, 3)))).then(() => check('點電腦可以移除，並同步', true), (e) => check('點電腦可以移除，並同步', false, e.message));
  if ((await get(host)).room.players.length === 3) { await button(host, '加電腦'); await count(host, 4); }
  await button(host, '設定'); await sleep(1500);
  await press(host, '.sheet .tile', { text: '同桌' });
  await press(host, '.sheet .tile', { text: '經典夜' });
  await press(host, '.sheet .tile', { text: '明月' });
  await press(host, '.sheet .tile', { text: '改角色稱呼' }); await sleep(400);
  await host.page.locator('.names input').first().fill('測試狼');
  await button(host, '完成'); await sleep(1200);
  await shot(host, `${dir}/settings.png`);
  await press(host, '.sheet .x');
  const want = (await get(host)).room;
  for (const p of [a, b]) {
    const r = (await get(p)).room;
    check(`${p.name} 收到玩法、月相、同桌、稱呼`, ['mode', 'moon', 'together'].every((k) => r[k] === want[k]) && JSON.stringify(r.roleNames) === JSON.stringify(want.roleNames) && want.together && want.moon === 'bright', JSON.stringify([r.mode, r.moon, r.together, r.roleNames]));
  }
  await shot(a, `${dir}/settings-guest.png`);
  let before = null;
  for (let round = 1; round <= 2; round++) {
    await button(host, '開始'); await Promise.all([host, a, b].map((p) => seesPhase(p, 'deal')));
    if (round === 1) { await sleep(800); await shot(a, `${dir}/together-deal.png`); }
    await playOut([host, a, b], { onPhase: async (t) => { if (round === 1 && /tap|day/.test(t)) { await sleep(600); await shot(a, `${dir}/together-${t}.png`); } } });
    const views = (await Promise.all([host, a, b].map(get))).map((s) => s.view);
    check(`第 ${round} 局結果一致，玩法 ${views[0].mode}`, sameResult(views) && views[0].mode === want.mode);
    const now = views[0].result.scores;
    if (before) check('積分累計', Object.keys(now).every((k) => now[k] >= (before[k] ?? 0)) && Object.values(now).reduce((x, y) => x + y, 0) > Object.values(before).reduce((x, y) => x + y, 0), `${JSON.stringify(Object.values(before))} → ${JSON.stringify(Object.values(now))}`);
    before = now;
    for (const p of [a, b]) if (p.trouble) { check(`${p.name} 操作順利`, false, [...p.trouble].join('；')); p.trouble = null; }
    await button(host, '再玩一次', { wait: 30000 });
    await Promise.all([host, a, b].map((p) => until(p, () => !window.__game.store.get().view, null, 15000, '回到大廳')));
  }
  check('再玩一次，三人都回大廳', true);
});

await run('drop', async (lab) => {
  const host = await lab.player('房主');
  const code = await create(host);
  const [a, b] = [await lab.player('甲'), await lab.player('乙')];
  await join(a, code); await join(b, code); await Promise.all([host, a, b].map((p) => count(p, 3)));
  await button(host, '開始'); await seesPhase(a, 'deal');
  const id = (await get(a)).view.me.id; const role = (await get(a)).view.me.initial ?? (await get(a)).view.me.role;
  const online = (x) => window.__game.store.get().room.players.find((p) => p.id === x)?.connected;

  // 分頁突然消失（沒有機會說再見）
  let t0 = Date.now();
  await a.page.goto('chrome://crash').catch(() => {});
  await until(host, (x) => window.__game.store.get().room.players.find((p) => p.id === x)?.connected === false, id, 30000, '發現斷線');
  check('玩家突然斷線，房主發現', true, `${((Date.now() - t0) / 1000).toFixed(1)} 秒`);
  await sleep(500); await shot(host, `${dir}/lost-host.png`);
  // 其他人繼續，電腦代打讓遊戲往下走
  t0 = Date.now();
  while ((await get(host)).view.phase === 'deal' && Date.now() - t0 < 60000) { await turn(host); await turn(b); await sleep(300); }
  check('斷線者由電腦代打，遊戲往下走', (await get(host)).view.phase !== 'deal', `${((Date.now() - t0) / 1000).toFixed(1)} 秒`);
  // 同一支手機重新打開連結
  a.page = await a.context.newPage();
  await a.page.goto(`${lab.base}#${code}`);
  await a.page.waitForSelector('.home');
  if (!(await get(a)).view) { await button(a, '進村', { wait: 5000 }).catch(() => {}); }
  await until(a, () => window.__game.store.get().view, null, 30000, '回到遊戲');
  let v = (await get(a)).view;
  check('重新打開連結，坐回原位、身分不變', v.me.id === id && (v.me.initial ?? v.me.role) === role, `${v.phase}`);
  await until(host, (x) => window.__game.store.get().room.players.find((p) => p.id === x)?.connected, id);
  check('房主看到他回來', await host.page.evaluate(online, id));

  // 來賓重新整理
  await b.page.reload(); t0 = Date.now();
  await until(b, () => window.__game?.store.get().view, null, 30000, '重新整理後回到遊戲');
  check('來賓重新整理後自動回到遊戲', true, `${((Date.now() - t0) / 1000).toFixed(1)} 秒`);

  // 房主重新整理
  const old = (await get(host)).view; t0 = Date.now();
  host.page.reload().catch(() => {});
  await sleep(1500); console.log('房主重新整理時，來賓畫面：', await text(a), JSON.stringify((await get(a)).net)); await shot(a, `${dir}/host-reload-guest.png`);
  await until(host, () => window.__game?.store.get().view, null, 60000, '房主接續');
  const now = (await get(host)).view;
  check('房主重新整理後接續同一局', now.me.role === old.me.role && now.players.length === 3, `${old.phase}→${now.phase}，${((Date.now() - t0) / 1000).toFixed(1)} 秒`);
  for (const p of [a, b]) await until(p, () => window.__game.store.get().net.status === 'connected', null, 40000, '重新連上');
  check('兩位來賓自動連回', true, `${((Date.now() - t0) / 1000).toFixed(1)} 秒`);
  await playOut([host, a, b]);
  check('接續後玩到結果，三人一致', sameResult((await Promise.all([host, a, b].map(get))).map((s) => s.view)));
  for (const p of [host, a, b]) if (p.trouble) check(`${p.name} 操作順利`, false, [...p.trouble].join('；'));

  // 房主突然關掉
  await host.page.goto('chrome://crash').catch(() => {});
  await sleep(14000);
  console.log('房主消失 14 秒，來賓畫面：', await text(a), JSON.stringify((await get(a)).net));
  await shot(a, `${dir}/host-gone.png`);
  const status = await a.page.evaluate(() => document.querySelector('.offline')?.textContent ?? '');
  check('房主突然斷線時，來賓看得到說明', !!status, status);
  host.page = await host.context.newPage();

  // 房主按離開
  const h2 = await lab.player('新房主'); const c = await lab.player('丙');
  const code2 = await create(h2); await join(c, code2); await count(c, 2);
  await button(h2, '離開');
  const msg = await toast(c); check('房主按離開的提示', msg.includes('房主'), msg);
  await shot(c, `${dir}/host-left.png`);
});
console.log(`共 ${report.length} 項，${report.filter((x) => !x[1]).length} 項有問題`);
process.exit(0);
