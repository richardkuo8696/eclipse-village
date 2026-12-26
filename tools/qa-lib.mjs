// 多人測試共用工具：本機網站與牽線伺服器、每位玩家獨立的瀏覽器環境、照畫面座標點按鈕。
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { PeerServer } from 'peer';

export const SIZES = {
  手機直: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  手機小: { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true },
  手機橫: { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true },
  平板直: { viewport: { width: 820, height: 1180 }, isMobile: true, hasTouch: true },
  平板橫: { viewport: { width: 1180, height: 820 }, isMobile: true, hasTouch: true },
  電腦: { viewport: { width: 1440, height: 900 } },
};
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.wasm': 'application/wasm', '.mp3': 'audio/mpeg' };

export async function openLab({ fps = 3, models = true, shots } = {}) {
  if (shots) await mkdir(shots, { recursive: true });
  const web = http.createServer(async (req, res) => {
    const name = decodeURIComponent(req.url.split('?')[0]);
    try {
      const body = await readFile(path.join('docs', path.normalize(name === '/' ? '/index.html' : name)));
      res.writeHead(200, { 'content-type': name === '/' ? 'text/html' : TYPES[path.extname(name)] ?? 'application/octet-stream' });
      res.end(body);
    } catch { res.writeHead(404); res.end(); }
  }).listen(0, '127.0.0.1');
  await new Promise((r) => web.once('listening', r));
  const peerPort = 9100 + Math.floor(Math.random() * 800);
  const peer = PeerServer({ port: peerPort, host: '127.0.0.1', path: '/' });
  const live = process.env.LIVE; // 設成正式網址，就用公用的牽線服務測線上版
  const base = live ? `${live}?debug&quality=low` : `http://127.0.0.1:${web.address().port}/?debug&quality=low&peer=127.0.0.1:${peerPort}`;
  const browser = await chromium.launch({
    proxy: live && process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined,
    executablePath: process.env.CHROME ?? '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--mute-audio', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--disable-features=WebRtcHideLocalIpsWithMdns'],
  });
  const problems = [];
  async function player(name, size = SIZES.手機直, hash = '') {
    const context = await browser.newContext({ ...size, permissions: ['microphone', 'camera', 'clipboard-read', 'clipboard-write'] });
    // 沒有顯示卡時每台只畫幾格，才能同時開很多台
    await context.addInitScript((ms) => { window.requestAnimationFrame = (f) => setTimeout(() => f(performance.now()), ms); window.cancelAnimationFrame = clearTimeout; }, 1000 / fps);
    // 沒有顯示卡時畫 3D 很慢，只在截圖前打開
    await context.addInitScript((on) => {
      window.__draw = on;
      for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) {
        const real = WebGL2RenderingContext.prototype[k];
        WebGL2RenderingContext.prototype[k] = function (...a) { if (window.__draw) real.apply(this, a); };
      }
    }, false);
    // 測試玩法時不播教學動畫
    await context.addInitScript(() => localStorage.setItem('eclipse-village:intro-seen', '["short","long"]'));
    if (!models) await context.route('**/*.glb', (r) => r.abort());
    const page = await context.newPage();
    const p = { name, page, context, touch: !!size.hasTouch };
    page.on('pageerror', (e) => problems.push(`${name}: ${e.message}`));
    page.on('response', (r) => { if (r.status() >= 400) problems.push(`${name}: ${r.status()} ${r.url()}`); });
    await page.goto(base + hash);
    await page.waitForFunction(() => window.__game && document.querySelector('.home,.top'));
    return p;
  }
  return { base, browser, player, problems, async close() { await browser.close(); web.close(); web.closeAllConnections?.(); peer.close?.(); } };
}

export const get = (p) => p.page.evaluate(() => {
  const { room, view, net } = window.__game.store.get();
  return JSON.parse(JSON.stringify({ room, view, net }));
});
/** 按鈕的中心點；被別的東西蓋住、停用或不在畫面內就說明原因 */
const spot = (p, sel, text) => p.page.evaluate(([s, t]) => {
  const all = [...document.querySelectorAll(s)].filter((e) => !t || (e.getAttribute('aria-label') ?? e.textContent).includes(t));
  if (!all.length) return { why: '找不到' };
  let why = '';
  for (const e of all) {
    e.scrollIntoViewIfNeeded?.();
    const r = e.getBoundingClientRect();
    if (e.hidden || !r.width) { why = '看不到'; continue; }
    if (e.disabled) { why = '停用'; continue; }
    const x = r.x + r.width / 2; const y = r.y + r.height / 2;
    const hit = document.elementFromPoint(x, y);
    if (hit && (e.contains(hit) || hit.contains(e) && hit.tagName === 'LABEL')) return { x, y };
    const top = hit?.closest('button,[class]:not(svg *)');
    why = `被 ${top ? top.dataset.target ?? top.getAttribute('aria-label') ?? top.className : hit?.tagName ?? '畫面外'} 蓋住 (${Math.round(x)},${Math.round(y)})`;
  }
  return { why };
}, [sel, text]);
export async function press(p, sel, { text, wait = 8000, hold = 0 } = {}) {
  const end = Date.now() + wait;
  let at;
  do { at = await spot(p, sel, text); if (!at.why) break; await sleep(150); } while (Date.now() < end);
  if (at.why) throw new Error(`${p.name} 按不到「${text ?? sel}」：${at.why}`);
  await p.page.mouse.move(at.x, at.y);
  await p.page.mouse.down();
  if (hold) await sleep(hold);
  await p.page.mouse.up();
}
export const button = (p, text, opt) => press(p, 'button', { text, ...opt });
export async function until(p, fn, arg, timeout = 20000, what = '') {
  try { await p.page.waitForFunction(fn, arg, { timeout, polling: 150 }); } catch { throw new Error(`${p.name} 等不到：${what || fn}`); }
}
export async function shot(p, file) {
  await p.page.evaluate(() => { window.__draw = true; return new Promise((r) => setTimeout(r, 700)); });
  await p.page.screenshot({ path: file });
  await p.page.evaluate(() => { window.__draw = false; });
}
export async function named(p) { await p.page.fill('input[aria-label="你的名字"]', p.name); }
export async function create(p) {
  await named(p); await button(p, '開房間');
  await until(p, () => window.__game.store.get().room?.code, null, 20000, '開房');
  return (await get(p)).room.code;
}
export async function join(p, code) {
  await named(p); await button(p, '加入');
  await p.page.fill('input[aria-label="房號"]', code);
  try { await button(p, '進村', { wait: 2000 }); } catch (e) { (p.trouble ??= new Set()).add(e.message); await p.page.press('input[aria-label="房號"]', 'Enter'); }
}
/** 大廳裡房主換玩法 */
export async function chooseMode(host, id) {
  await press(host, '.mode-now'); await sleep(700);
  await press(host, `[data-mode="${id}"]`); await sleep(300);
  if (await host.page.$('.sheet .x')) await press(host, '.sheet .x');
  await until(host, (m) => window.__game.store.get().room.mode === m, id, 5000, '換玩法');
}
export const count = (p, n) => until(p, (k) => window.__game.store.get().room?.players.length === k, n, 30000, `${n} 人`);

/** 點光圈中心，再確認選到的就是他。光圈重疊時由遊戲決定離手指最近的人 */
async function pick(p, target) {
  const sel = `.ev-target[data-target="${target}"]`;
  await p.page.waitForSelector(sel, { timeout: 9000 }); // 入夜的過場演完才出現
  const [x, y] = await p.page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
  if (p.touch) await p.page.touchscreen.tap(x, y); else await p.page.mouse.click(x, y);
  const on = await p.page.evaluate(() => [...document.querySelectorAll('.ev-target[aria-pressed=true]')].map((b) => b.dataset.target));
  if (on.length && !on.includes(target)) throw new Error(`${p.name} 點 ${target} 的中心，卻選到 ${on}`);
  if (!on.length) throw new Error(`${p.name} 點 ${target} 的中心 (${Math.round(x)},${Math.round(y)}) 沒有反應`);
}
/** 這位玩家照畫面做一步。回傳做了什麼 */
export async function turn(p) {
  const { view: v } = await get(p);
  if (!v || v.phase === 'result') return v?.phase ?? null;
  const key = `${v.gameId ?? ''}${v.long?.round ?? 0}:${v.phase}:${v.step?.index}:${v.step?.kind}`;
  if (p.did === key) return v.phase;
  try {
    // 看完說明的卡片都有一顆按鈕；同桌時改成按住看
    if (v.step?.kind !== 'shot' && (['deal', 'dawn', 'verdict'].includes(v.phase) || ['open', 'vision'].includes(v.step?.kind))) {
      const card = await p.page.evaluate(() => ({ go: !!document.querySelector('.card-foot .go'), who: !!document.querySelector('.card-foot [data-guide=who]'), off: document.querySelector('.card-foot .go')?.disabled }));
      if (!card.go) return v.phase; // 過場動畫中，或已經看完在等別人
      if (card.who && card.off) await press(p, '.card-foot [data-guide=who]', { hold: 700, wait: 3000 });
      await press(p, '.card-foot .go', { wait: 3000 });
      p.did = key;
    }
    if (v.phase === 'day' && !v.me.out) { await press(p, '[data-guide=ready]', { wait: 3000 }); p.did = key; }
    if (v.prompt?.max > 0 && !v.prompt.done && (['night', 'vote'].includes(v.phase) || v.prompt.ability === 'shoot')) {
      // 女巫有時不用藥；其他時候隨便點一個人
      if (v.prompt.ability === 'potion' && Math.random() < 0.4) { await press(p, '#ui ~ * .ev-dock button, .ev-dock button', { text: '跳過', wait: 3000 }); p.did = key; return v.phase; }
      const plan = p.plan?.(v)?.filter((t) => v.prompt.targets.includes(t)) ?? []; // 測試想看特定情況時，先點這些
      const list = [...plan, ...v.prompt.targets.filter((t) => t !== 'peace' && !plan.includes(t)).sort(() => Math.random() - 0.5)];
      for (const t of list.slice(0, Math.max(1, v.prompt.max))) await pick(p, t);
      p.did = key;
    }
  } catch (e) { const now = (await get(p)).view; if (now?.phase === v.phase && now?.step?.index === v.step?.index && now?.step?.kind === v.step?.kind) (p.trouble ??= new Set()).add(`${v.phase}: ${e.message}`); }
  return v.phase;
}
/** 玩到結果。onPhase(階段) 在每個新階段、大家動作之前呼叫 */
export async function playOut(players, { onPhase, onTick, limit = 300000 } = {}) {
  const seen = new Set();
  const end = Date.now() + limit;
  for (const p of players) p.did = null;
  for (;;) {
    const { view } = await get(players[0]);
    const tag = view && (view.long ? `${view.long.round}-` : '') + (view.phase === 'night' ? `night${view.step?.index}${view.step?.kind ?? ''}` : view.phase + (view.long ? view.step?.kind ?? '' : ''));
    if (tag && !seen.has(tag)) { seen.add(tag); await onPhase?.(tag); }
    await onTick?.();
    const phases = await Promise.all(players.map(turn));
    if (phases.every((x) => x === 'result')) return [...seen];
    if (Date.now() > end) throw new Error(`超過時間，停在 ${phases}`);
    await sleep(250);
  }
}
export function sameResult(views) {
  const pick = (r) => JSON.stringify([r.final, r.votes, r.out, r.winners, r.winnerIds, r.scores, r.swaps, r.round, r.last, r.history]);
  return new Set(views.map((v) => pick(v.result))).size === 1;
}

/** 找出畫面上的重疊、切字、超出畫面、按不到的按鈕 */
export const audit = (p) => p.page.evaluate(() => {
  const out = [];
  const W = innerWidth; const H = innerHeight;
  if (document.querySelector('.sheet')) return out;
  const vis = (e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && r.width > 1 && r.height > 1 && e.checkVisibility?.({ opacityProperty: true }) !== false; };
  const nameOf = (e) => (e.getAttribute('aria-label') ?? e.textContent).trim().slice(0, 14);
  for (const b of document.querySelectorAll('#ui button, #ui input, #guide button')) {
    if (!vis(b) || b.closest('.sheet,.log')) continue;
    const r = b.getBoundingClientRect();
    if (r.x < -1 || r.y < -1 || r.right > W + 1 || r.bottom > H + 1) { if (!b.classList.contains('ev-target')) out.push(`超出畫面：${nameOf(b)}`); continue; }
    if (Math.min(r.width, r.height) < 40) out.push(`按鈕太小：${nameOf(b)} ${Math.round(r.width)}×${Math.round(r.height)}`);
    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    if (!b.disabled && hit && !hit.closest('.flash,.shade') && !b.contains(hit) && !hit.contains(b)) out.push(`被蓋住：${nameOf(b)} ← ${hit.closest('button')?.getAttribute('aria-label') ?? hit.className}`);
  }
  const texts = [];
  const walk = document.createTreeWalker(document.getElementById('ui'), NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode; const e = n.parentElement;
    if (!n.data.trim() || !vis(e) || e.closest('.sheet,.log,.logo,.cine,.flash')) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    const r = range.getBoundingClientRect();
    if (r.width < 2) continue;
    if (r.x < -1 || r.right > W + 1 || r.y < -1 || r.bottom > H + 1) out.push(`文字超出畫面：${n.data.trim().slice(0, 14)}`);
    for (let a = e; a && a.id !== 'ui'; a = a.parentElement) { const s = getComputedStyle(a); const q = a.getBoundingClientRect(); if (s.overflowX !== 'visible' && (r.right > q.right + 1 || r.x < q.x - 1)) { out.push(`文字切掉：${n.data.trim().slice(0, 14)}`); break; } }
    texts.push({ t: n.data.trim().slice(0, 10), r, e, tag: e.closest('.tag') });
  }
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const a = texts[i]; const b = texts[j];
    if (a.tag && a.tag === b.tag) continue;
    const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.x, b.r.x); const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.y, b.r.y);
    if (w > 3 && h > 4) out.push(`文字重疊：${a.t}／${b.t}`);
  }
  return [...new Set(out)];
});
