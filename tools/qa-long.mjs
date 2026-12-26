// 多夜玩法「狼人殺」：node tools/qa-long.mjs play 6 9 12 | drop | rush | table | screens <截圖資料夾>
import { SIZES, audit, button, chooseMode, count, create, get, join, openLab, playOut, press, sameResult, shot, sleep, until } from './qa-lib.mjs';

const [what, ...rest] = process.argv.slice(2);
const PHONE = { viewport: { width: 390, height: 700 }, isMobile: true, hasTouch: true };
let failed = 0;
const check = (name, ok, note = '') => { if (!ok) failed++; console.log(`${ok ? '通過' : '有問題'}｜${name}${note ? `｜${note}` : ''}`); };

/** 這個人的畫面資料裡，有沒有不該知道的事。truth 是房主手上的真實狀態 */
function leaks(v, truth) {
  const out = [];
  const bad = (cond, text) => { if (cond) out.push(`${v.long.round}-${v.phase}${v.step?.kind ?? ''} ${v.me.role}${v.me.out ? '（出局）' : ''}：${text}`); };
  const wolf = (id) => truth.role[id] === 'werewolf';
  for (const p of v.players) {
    bad(p.out && !['night', 'vote', 'shot'].includes(p.out.by), `看得到死因 ${p.out?.by}`);
    if (v.phase === 'result' || v.me.out || p.out || p.id === v.me.id) continue;
    const mate = wolf(v.me.id) && wolf(p.id);
    const seen = v.me.role === 'seer' && v.reveals.some((r) => r.kind === 'see' && r.targets[0] === `p:${p.id}`);
    bad(p.known && !mate && !(seen && p.known === 'werewolf'), `看得到 ${p.name} 的身分`);
    bad(p.side && !seen, `看得到 ${p.name} 是好人還是狼人`);
  }
  // 獵人選好之前，也看不到場上的人的身分
  bad(v.me.out && truth.shooter === v.me.id && ['dawn', 'verdict'].includes(v.phase) && v.step?.kind !== 'after' && v.players.some((p) => !p.out && p.id !== v.me.id && p.known), '獵人開槍前看得到身分');
  if (v.phase === 'result') return out;
  bad(v.result, '提早看到結果');
  bad(v.long.potions && v.me.role !== 'witch', '看得到女巫的藥');
  bad(v.prompt && 'victim' in v.prompt && v.me.role !== 'witch', '看得到誰被咬');
  bad(v.prompt?.mates && !wolf(v.me.id), '看得到狼人點了誰');
  bad(v.reveals.some((r) => ['pack', 'bite'].includes(r.kind) && !wolf(v.me.id)), '拿到狼人的線索');
  bad(v.reveals.some((r) => ['victim', 'potion'].includes(r.kind) && v.me.role !== 'witch'), '拿到女巫的線索');
  if (!v.me.out) bad(v.log.some((l) => l.text?.startsWith('鬼話')), '看得到出局的人說的話');
  const raw = JSON.stringify(v);
  bad(/"(bite|poison)"/.test(raw.replace(/"(ability|did|kind)":"(bite|poison)"/g, '').replace(/"poison":(true|false)/g, '')) && v.me.role !== 'witch', '資料裡有死因的字');
  return out;
}
const truthOf = (host) => host.page.evaluate(() => { const s = JSON.parse(window.__game.host.serialize()?.game ?? 'null'); return s && { role: s.role, out: s.out, poisoned: s.poisoned, shooter: s.shooter }; });
const act = (p, action) => p.page.evaluate((a) => window.__game.dispatch({ type: 'act', action: a }), action);
/** 房主那端把身分換成指定的，讓想看的情況一定發生 */
const rig = (host, map) => host.page.evaluate((want) => {
  const { host: h } = window.__game;
  const saved = h.serialize();
  const s = JSON.parse(saved.game);
  for (const [id, role] of Object.entries(want)) {
    const other = Object.keys(s.role).find((k) => s.role[k] === role && !(k in want && want[k] === role && k !== id));
    [s.role[id], s.role[other]] = [s.role[other], s.role[id]];
  }
  h.restore({ ...saved, game: JSON.stringify(s) });
}, map);

async function room(lab, sizes, { bots = 0, together = false } = {}) {
  const players = [];
  for (const [name, size] of sizes) players.push(await lab.player(name, size));
  const code = await create(players[0]);
  for (const p of players.slice(1)) await join(p, code);
  await Promise.all(players.map((p) => count(p, players.length)));
  for (let i = 1; i <= bots; i++) { await button(players[0], '加電腦'); await count(players[0], players.length + i); }
  if (together) { await button(players[0], '設定'); await sleep(1200); await press(players[0], '.sheet .tile', { text: '同桌' }); await press(players[0], '.sheet .x'); await sleep(500); }
  await chooseMode(players[0], 'long');
  await button(players[0], '開始');
  await Promise.all(players.map((p) => until(p, () => window.__game.store.get().view?.phase === 'deal', null, 30000, '發身分')));
  players.code = code;
  return players;
}
const phones = (n) => Array.from({ length: n }, (_, i) => [`玩家${i + 1}`, PHONE]);
function watch(players, found) {
  let n = 0;
  const said = new Set();
  return async () => {
    if (n++ % 2) return;
    const truth = await truthOf(players[0]);
    if (!truth) return;
    await Promise.all(players.map(async (p) => {
      const { view: v } = await get(p);
      if (!v) return;
      for (const x of leaks(v, truth)) found.add(`${p.name} ${x}`);
      const tag = `${p.name}${v.long.round}${v.phase}`;
      if (v.comms.ghost && v.comms.canText && !said.has(tag)) { said.add(tag); await act(p, { type: 'say', text: `鬼話 ${tag}` }); }
    }));
  };
}
async function finish(name, lab, players, found, t0) {
  const views = (await Promise.all(players.map(get))).map((s) => s.view);
  const r = views[0].result;
  check(`${name}：每人結果一致`, sameResult(views), `${Math.round((Date.now() - t0) / 1000)} 秒，第 ${r.round} 夜結束，贏家 ${r.winners}，過程 ${r.history.map((h) => `夜${h.night.length}票${h.vote?.out.length ?? '-'}槍${h.shot ? 1 : 0}`).join(' ')}`);
  if (found) check(`${name}：沒有洩漏`, !found.size, [...found].slice(0, 8).join('；'));
  for (const p of players) if (p.trouble) check(`${name}：${p.name} 操作順利`, false, [...p.trouble].slice(0, 4).join('；'));
  const errors = [...new Set(lab.problems)].filter((x) => !x.includes('.glb'));
  check(`${name}：沒有頁面錯誤`, !errors.length, errors.slice(0, 4).join(' / '));
}

if (what === 'play') for (const n of rest.map(Number)) {
  const lab = await openLab({ fps: 3, models: false });
  const t0 = Date.now(); let players = [];
  try {
    players = await room(lab, phones(n));
    const found = new Set();
    await playOut(players, { onTick: watch(players, found), limit: 1500000 });
    await finish(`${n} 人`, lab, players, found, t0);
  } catch (e) { check(`${n} 人`, false, e.message); for (const p of players) { const s = await get(p).catch(() => null); console.log('  ', p.name, s?.view?.long?.round, s?.view?.phase, s?.view?.step?.kind, s?.view?.me.role, !!s?.view?.me.out, JSON.stringify(s?.net), [...p.trouble ?? []].join('；')); } }
  await lab.close();
}

const back = (p, ms = 40000) => until(p, () => window.__game?.store.get().view && window.__game.store.get().net.status === 'connected', null, ms, '回到遊戲');
const words = (p) => p.page.evaluate(() => (document.getElementById('ui').innerText + document.getElementById('guide').innerText).replace(/\s+/g, ' ').trim());

/** 重新整理後，位子、身分、出局狀態和知道的事都要一樣 */
async function reload(p, tag, host = null) {
  const old = (await get(p)).view;
  const t0 = Date.now();
  await p.page.reload();
  await back(p, 60000);
  p.did = null;
  const now = (await get(p)).view;
  const same = now.me.id === old.me.id && now.me.role === old.me.role && JSON.stringify(now.me.out) === JSON.stringify(old.me.out) && now.reveals.length >= old.reveals.length && now.long.round >= old.long.round;
  await sleep(2500);
  const text = await words(p);
  check(`${tag}：${p.name}${old.me.out ? '（出局）' : ''}${p === host ? '房主' : ''}重新整理`, same && text.length > 10, `${((Date.now() - t0) / 1000).toFixed(1)} 秒，${old.phase}→${now.phase}，畫面「${text.slice(0, 90)}」`);
}
if (what === 'drop') {
  const lab = await openLab({ fps: 4, models: false });
  const t0 = Date.now(); let players = [];
  try {
    players = await room(lab, phones(6));
    const [host, a, b, c, d, e] = players;
    const id = Object.fromEntries(await Promise.all(players.map(async (p) => [p.name, (await get(p)).view.me.id])));
    // 狼人是 a、b。第一天大家投 e，之後狼人咬 c
    await rig(host, { [id[a.name]]: 'werewolf', [id[b.name]]: 'werewolf', [id[e.name]]: 'hunter', [id[host.name]]: 'seer' });
    for (const p of players) p.plan = (v) => (v.prompt.ability === 'vote' ? [v.long.round === 1 ? `p:${id[e.name]}` : `p:${id[a.name]}`] : v.prompt.ability === 'bite' ? [`p:${id[c.name]}`] : v.prompt.ability === 'shoot' ? [`p:${id[b.name]}`] : []);
    const found = new Set(); const did = [];
    const once = async (when, name, fn) => { if (!when || did.includes(name)) return; did.push(name); await fn(); };
    await playOut(players, {
      onTick: watch(players, found), limit: 540000,
      onPhase: async (tag) => {
        await once(tag === '1-night0tap', 'n', () => reload(a, '夜晚'));
        await once(tag === '1-day', 'd', () => reload(b, '白天'));
        await once(tag === '1-vote', 'v', async () => { // 分頁突然消失，晚一點才回來
          const me = (await get(c)).view.me;
          await c.page.goto('chrome://crash').catch(() => {});
          await until(host, (x) => window.__game.store.get().room.players.find((p) => p.id === x)?.connected === false, me.id, 30000, '發現斷線');
          c.page = await c.context.newPage(); await c.page.goto(`${lab.base}#${players.code}`); await c.page.waitForSelector('.home,.top');
          if (!(await get(c)).view) await button(c, '進村', { wait: 5000 }).catch(() => {});
          await back(c); c.did = null;
          const now = (await get(c)).view;
          check('投票：分頁消失再回來', now.me.id === me.id && now.me.role === me.role, `回來時 ${now.phase}`);
        });
        await once(tag === '1-verdict', 'r', () => reload(d, '公布票數'));
        await once(tag === '1-verdictshot', 's', () => reload(e, '獵人開槍'));
        await once(tag === '2-night0tap', 'g', () => reload(e, '夜晚'));
        await once(tag === '2-dawn', 'h', () => reload(host, '天亮', host));
        await once(tag === '2-day', 'h2', async () => { for (const p of players.slice(1)) await back(p); check('房主重新整理後，大家自動連回', true); });
      },
    });
    console.log('做過', did.join(' '));
    await finish('斷線局', lab, players, found, t0);
  } catch (e) { check('斷線局', false, e.message); for (const p of players) { const s = await get(p).catch(() => null); console.log('  ', p.name, s?.view?.long?.round, s?.view?.phase, s?.view?.step?.kind, !!s?.view?.me.out, JSON.stringify(s?.net), [...p.trouble ?? []].join('；')); } }
  await lab.close();
}

if (what === 'rush') { // 真人都出局後看結局
  const lab = await openLab({ fps: 4, models: false, shots: rest[0] });
  try {
    const players = await room(lab, phones(2), { bots: 6 });
    const [host, a] = players;
    const ids = await Promise.all(players.map(async (p) => (await get(p)).view.me.id));
    await rig(host, { [ids[0]]: 'villager', [ids[1]]: 'seer' });
    await playOut(players, { limit: 60000, onPhase: async (tag) => { if (tag === '1-day') throw new Error('到白天了'); } }).catch((e) => { if (e.message !== '到白天了') throw e; });
    await host.page.evaluate((list) => {
      const { host: h } = window.__game; const saved = h.serialize(); const s = JSON.parse(saved.game);
      for (const id of list) s.out[id] = { round: 1, by: 'vote' };
      h.restore({ ...saved, game: JSON.stringify(s) });
    }, ids);
    await sleep(2500);
    if (rest[0]) await shot(a, `${rest[0]}/看結局.png`);
    check('真人都出局，出現「看結局」', !!(await a.page.$('[data-guide=rush]')), (await words(a)).slice(0, 120));
    const t0 = Date.now();
    await press(a, '[data-guide=rush]');
    await Promise.all(players.map((p) => until(p, () => window.__game.store.get().view?.phase === 'result', null, 90000, '結局')));
    const views = (await Promise.all(players.map(get))).map((s) => s.view);
    check('按了以後快轉到結局，兩人一致', sameResult(views), `${((Date.now() - t0) / 1000).toFixed(1)} 秒，第 ${views[0].result.round} 夜`);
    await sleep(9000);
    if (rest[0]) await shot(a, `${rest[0]}/看結局後.png`);
    await button(host, '再玩一次', { wait: 30000 });
    await Promise.all(players.map((p) => until(p, () => !window.__game.store.get().view, null, 15000, '回到大廳')));
    check('再玩一次回到大廳', (await get(a)).room.mode === 'long');
  } catch (e) { check('看結局', false, e.message); }
  check('看結局：沒有頁面錯誤', !lab.problems.filter((x) => !x.includes('.glb')).length, lab.problems.slice(0, 3).join(' / '));
  await lab.close();
}

if (what === 'table') { // 同桌：場上的人，沒按住「我是誰」之前畫面要一樣
  const lab = await openLab({ fps: 4, models: false, shots: rest[0] });
  let players = [];
  try {
    players = await room(lab, phones(4), { bots: 4, together: true });
    const [host, a, b, c] = players;
    const id = await Promise.all(players.map(async (p) => (await get(p)).view.me.id));
    await rig(host, { [id[0]]: 'witch', [id[1]]: 'werewolf', [id[2]]: 'seer', [id[3]]: 'villager' });
    const look = (p) => p.page.evaluate(() => {
      const seen = (e) => e.checkVisibility?.({ opacityProperty: true, visibilityProperty: true });
      const me = window.__game.store.get().view;
      const mine = me.players.find((x) => x.id === me.me.id).name;
      const one = (e) => { const r = e.getBoundingClientRect(); return `${(e.getAttribute('aria-label') ?? e.textContent).trim()}@${Math.round(r.y / 6)}${e.disabled ? '停用' : ''}`; };
      return {
        字: [...document.querySelectorAll('.guide-line,.card,.ev-say')].filter(seen).map((e) => e.innerText.replace(/\s+/g, ' ').replaceAll(mine, '我')),
        按鈕: [...document.querySelectorAll('#ui button:not(.ev-target),.ev-dock button')].filter(seen).filter((e) => !e.closest('.tag')).map(one),
        光圈: document.querySelectorAll('.ev-target:not([hidden])').length,
        光圈樣子: [...new Set([...document.querySelectorAll('.ev-target:not([hidden])')].map((e) => `${e.className}${e.innerHTML.replace(/style="[^"]*"/g, '')}`))].length,
      };
    });
    const seen = {};
    await playOut(players, { limit: 200000, onPhase: async (tag) => {
      if (/^3-/.test(tag) || tag.endsWith('result')) throw new Error('夠了');
      await sleep(tag.includes('tap') || tag.includes('dawn') || tag.includes('verdict') ? 5500 : 1500);
      const phase = (await get(host)).view;
      const rows = [];
      for (const p of players) { const v = (await get(p)).view; if (v.phase === phase.phase && !v.me.out) rows.push([v.me.role, JSON.stringify(await look(p))]); }
      const kinds = [...new Set(rows.map((r) => r[1]))];
      check(`同桌 ${tag}：場上 ${rows.length} 人畫面一樣`, kinds.length <= 1, kinds.length > 1 ? rows.map((r) => r.join('：')).join('\n    ') : kinds[0]?.slice(0, 260));
      if (rest[0] && /tap|dawn/.test(tag)) for (const p of [host, a]) await shot(p, `${rest[0]}/同桌-${tag}-${p.name}.png`);
      seen[tag] = 1;
    } }).catch((e) => { if (e.message !== '夠了') throw e; });
  } catch (e) { check('同桌', false, e.message); for (const p of players) if (p.trouble) console.log(p.name, [...p.trouble].join('；')); }
  await lab.close();
}

if (what === 'screens') { // 六種尺寸，獵人是手機直、女巫是手機小
  const dir = rest[0] ?? '/tmp/qa/long';
  const lab = await openLab({ fps: 4, shots: dir });
  const bugs = new Map(); let players = []; let n = 0;
  const snap = async (tag) => {
    const num = String(n++).padStart(2, '0');
    await Promise.all(players.map(async (p) => {
      for (const line of await audit(p)) { const k = `${p.name}｜${line}`; bugs.set(k, [...(bugs.get(k) ?? []), tag]); }
      await shot(p, `${dir}/${num}-${tag}-${p.name}.png`);
    }));
  };
  try {
    players = await room(lab, Object.entries(SIZES), { bots: Number(rest[1] ?? 4) });
    const id = await Promise.all(players.map(async (p) => (await get(p)).view.me.id));
    await rig(players[0], { [id[0]]: 'hunter', [id[1]]: 'witch', [id[2]]: 'werewolf', [id[3]]: 'werewolf', [id[4]]: 'seer', [id[5]]: 'villager' });
    const bot = (await get(players[0])).view.players.filter((p) => p.isBot).map((p) => `p:${p.id}`);
    for (const p of players) p.plan = (v) => (v.prompt.ability === 'vote' ? [`p:${id[0]}`] : v.prompt.ability === 'shoot' ? [bot[0]] : v.prompt.ability === 'bite' ? [`p:${id[4]}`] : v.prompt.ability === 'potion' ? [bot[1]] : []);
    await playOut(players, { limit: 900000, onPhase: async (tag) => {
      if (/^1-(night|dawn)/.test(tag) || (/^[3-9]/.test(tag) && !tag.endsWith('result'))) return;
      await sleep(/verdict$|dawn$/.test(tag) ? 1500 : 1000);
      if (/verdict$|dawn$/.test(tag)) await snap(`${tag}演出`);
      if (/verdict|dawn|night0tap/.test(tag)) await sleep(5000);
      await snap(tag);
      if (tag.endsWith('result')) { await sleep(9000); await snap('結局'); }
    } });
  } catch (e) { check('截圖', false, e.message); }
  for (const [k, tags] of bugs) console.log(k, '＠', tags.join(' '));
  for (const p of players) if (p.trouble) console.log('操作問題', p.name, [...p.trouble].slice(0, 4).join('；'));
  console.log([...new Set(lab.problems)].join('\n'));
  await lab.close();
}
process.exit(failed ? 1 : 0);
