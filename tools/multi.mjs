// 多裝置整合測試：同一個房間放手機、平板、電腦，用本機牽線伺服器真的連線玩完一局。
// 用法：node tools/multi.mjs [截圖資料夾]
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { PeerServer } from 'peer';

const shots = process.argv[2];
if (shots) await mkdir(shots, { recursive: true });
const root = path.resolve('docs');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.wasm': 'application/wasm', '.glb': 'model/gltf-binary' };
const web = http.createServer(async (req, res) => {
  const name = decodeURIComponent(req.url.split('?')[0]);
  try {
    const body = await readFile(path.join(root, name === '/' ? 'index.html' : name));
    res.writeHead(200, { 'content-type': types[path.extname(name)] ?? (name === '/' ? 'text/html' : 'application/octet-stream') });
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
}).listen(0, '127.0.0.1');
await new Promise((r) => web.once('listening', r));
const port = web.address().port;
const peerPort = 9100 + Math.floor(Math.random() * 500);
const peer = PeerServer({ port: peerPort, host: '127.0.0.1', path: '/' });

const DEVICES = [
  { name: '手機', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 },
  { name: '平板', viewport: { width: 1180, height: 820 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 },
  { name: '電腦', viewport: { width: 1440, height: 900 } },
];
const browser = await chromium.launch({
  executablePath: process.env.CHROME ?? '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required', '--disable-features=WebRtcHideLocalIpsWithMdns'],
});
const problems = [];
const pages = [];
for (const { name, ...options } of DEVICES) {
  const context = await browser.newContext({ ...options, permissions: ['microphone', 'camera'] });
  await context.addInitScript(() => localStorage.setItem('eclipse-village:intro-seen', '["short","long"]')); // 不播教學動畫
  const page = await context.newPage();
  page.on('pageerror', (e) => problems.push(`${name}: ${e.message}`));
  await page.goto(`http://127.0.0.1:${port}/?debug&peer=127.0.0.1:${peerPort}`);
  await page.waitForFunction(() => window.__game);
  pages.push({ name, page });
}
const state = (page) => page.evaluate(() => {
  const { room, view, net, voice } = window.__game.store.get();
  return { code: room?.code, players: room?.players, phase: view?.phase, result: view?.result, me: view?.me, net, mic: voice.mic };
});
const send = (page, event) => page.evaluate((e) => window.__game.dispatch(e), event);
const waitAll = (fn, arg, timeout = 20000) => Promise.all(pages.map(({ page }) => page.waitForFunction(fn, arg, { timeout })));
const shoot = async (tag) => { if (shots) await Promise.all(pages.map(({ name, page }) => page.screenshot({ path: `${shots}/${tag}-${name}.png` }))); };

let failed = false;
try {
  const [hostPage, ...guests] = pages;
  await send(hostPage.page, { type: 'create', name: hostPage.name });
  await hostPage.page.waitForFunction(() => window.__game.store.get().room?.code, null, { timeout: 15000 });
  const { code } = await state(hostPage.page);
  console.log('房號', code);
  await Promise.all(guests.map(({ name, page }) => send(page, { type: 'join', name, code })));
  await waitAll(() => window.__game.store.get().room?.players.length === 3);
  await send(hostPage.page, { type: 'addBot' });
  await send(hostPage.page, { type: 'addBot' });
  await waitAll(() => window.__game.store.get().room?.players.length === 5);
  console.log('五位玩家都在三台裝置上出現');
  await Promise.all(pages.map(({ page }) => send(page, { type: 'mic', on: true })));
  await shoot('1-lobby');

  await send(hostPage.page, { type: 'start' });
  await waitAll(() => window.__game.store.get().view?.phase);
  // 每台裝置自動回應 prompt；白天直接準備投票
  await Promise.all(pages.map(({ page }) => page.evaluate(() => {
    let last = '';
    const tick = () => {
      const { view } = window.__game.store.get();
      if (!view || view.result) return;
      const act = (action) => window.__game.dispatch({ type: 'act', action });
      const key = `${view.phase}:${view.step?.index}:${view.step?.kind}`;
      if (key === last) return;
      if (view.phase === 'day') { last = key; act({ type: 'say', text: '我是村民' }); act({ type: 'ready' }); return; }
      const prompt = view.prompt;
      if (prompt && prompt.max > 0 && !prompt.done) { last = key; act({ type: 'pick', targets: [prompt.targets[0]] }); }
    };
    window.__auto = setInterval(tick, 200);
  })));
  const seen = new Set();
  const deadline = Date.now() + 150000;
  for (;;) {
    const all = await Promise.all(pages.map(({ page }) => state(page)));
    for (const s of all) if (s.phase && !seen.has(s.phase)) { seen.add(s.phase); console.log('階段', s.phase); await shoot(`2-${s.phase}`); }
    if (all.every((s) => s.result)) {
      const finals = new Set(all.map((s) => JSON.stringify(s.result.final)));
      if (finals.size !== 1) throw new Error('三台裝置的結果不同');
      console.log('結果一致，獲勝：', all[0].result.winners.join(' ') || '無人');
      break;
    }
    if (Date.now() > deadline) throw new Error(`逾時，停在 ${all.map((s) => s.phase)}`);
    await new Promise((r) => setTimeout(r, 500));
  }
  await shoot('3-result');
  await send(hostPage.page, { type: 'again' });
  await waitAll(() => !window.__game.store.get().view);
  console.log('再玩一局：回到大廳');
} catch (error) {
  failed = true;
  console.error('失敗：', error.message);
  for (const { name, page } of pages) console.error(name, JSON.stringify(await state(page)).slice(0, 600));
}
if (problems.length) { failed = true; console.error('頁面錯誤：\n' + [...new Set(problems)].join('\n')); }
await browser.close(); web.close(); peer.close?.();
process.exit(failed ? 1 : 0);
