import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { host, join, listen, startHarness, until } from './harness.js';

let h;
before(async () => { h = await startHarness(); });
after(() => h?.close());
const closeAll = (...pages) => Promise.all(pages.map((p) => p.context().close()));

// 測試用的聲音是固定音調，AI 會把它當雜音消掉，所以測「聽不聽得到」時不載入模型。
async function group(n, { ai = false } = {}) {
  const pages = await Promise.all(Array.from({ length: n }, () => h.device()));
  if (!ai) await Promise.all(pages.map((p) => p.route('**/assets/voice/**', (route) => route.fulfill({ status: 404 }))));
  const code = await host(pages[0], h.opts, 'P0');
  const ids = [await pages[0].evaluate(() => room.id)];
  for (let i = 1; i < n; i++) ids.push(await join(pages[i], h.opts, code, `P${i}`));
  return { pages, ids };
}
const talk = (p, o) => p.evaluate((o) => room.voice.join(o), o);
const hears = (p, id, yes = true) => until(p, ([id, yes]) => (room.voice.levels[id] > 0) === yes, [id, yes]);
/** 這段時間內完全沒聽到，才算真的靜音。 */
const silentFor = (p, id, ms) => p.evaluate(async ([id, ms]) => {
  let max = 0;
  const end = Date.now() + ms;
  while (Date.now() < end) {
    max = Math.max(max, room.voice.levels[id] ?? 0);
    await new Promise((r) => setTimeout(r, 50));
  }
  return max === 0;
}, [id, ms]);

test('三人通話：互相聽得到，噤聲、分組、靜音都真的停', async () => {
  const { pages: [a, b, c], ids: [ia, ib, ic] } = await group(3);
  const r = await Promise.all([talk(a), talk(b), talk(c)]);
  assert.ok(r.every((x) => x.ok && x.mic));
  await Promise.all([hears(a, ib), hears(a, ic), hears(b, ia), hears(b, ic), hears(c, ia), hears(c, ib)]);

  await a.evaluate((id) => room.setComms({ silenced: [id] }), ib);
  await Promise.all([hears(a, ib, false), hears(c, ib, false)]);
  assert.ok(await silentFor(a, ib, 2500));
  assert.equal(await b.evaluate(() => room.voice.live), false);
  await hears(b, ia);

  await a.evaluate((g) => room.setComms({ groups: g }), [[ia, ib], [ic]]);
  await Promise.all([hears(a, ib), hears(a, ic, false), hears(c, ia, false)]);
  assert.ok(await silentFor(c, ia, 2500));

  await a.evaluate(() => room.setComms({}));
  await hears(c, ia);
  await b.evaluate(() => room.voice.setMuted(true));
  await hears(a, ib, false);
  assert.ok(await silentFor(a, ib, 2500));
  await until(a, (id) => room.players.find((p) => p.id === id).voice === 'muted', ib);

  await a.evaluate(() => room.setComms({ voice: false }));
  await hears(c, ia, false);
  assert.ok(await silentFor(c, ia, 2500));
  await closeAll(a, b, c);
});

test('沒有麥克風權限的人仍能收聽', async () => {
  const { pages: [a, b], ids: [ia] } = await group(2);
  await talk(a);
  await b.evaluate(() => { navigator.mediaDevices.getUserMedia = async () => { throw new DOMException('', 'NotAllowedError'); }; });
  assert.deepEqual(await talk(b), { ok: true, mic: false, error: 'mic-denied' });
  await hears(b, ia);
  await closeAll(a, b);
});

test('重新整理後，通話接得回來', async () => {
  const { pages: [a, b], ids: [ia, ib] } = await group(2);
  await Promise.all([talk(a), talk(b)]);
  await hears(a, ib);
  await b.reload();
  await b.evaluate(async (o) => { window.room = await net.restoreRoom({ peerOptions: o }); }, h.opts);
  await talk(b);
  await Promise.all([hears(a, ib), hears(b, ia)]);
  await closeAll(a, b);
});

test('AI 去雜音：有檔案就啟動，沒有就照常通話', async () => {
  const { pages: [a, b], ids: [ia] } = await group(2);
  assert.equal((await talk(a)).mic, true);
  assert.equal(await a.evaluate(() => room.voice.cleaning), false);
  await talk(b);
  await hears(b, ia);
  const { pages: [c, d] } = await group(2, { ai: true });
  await Promise.all([talk(c), talk(d)]);
  assert.equal(await c.evaluate(() => room.voice.cleaning), true);
  await until(d, () => Object.values(room.voice.peers)[0] === 'connected');
  await closeAll(a, b, c, d);
});

test('視訊：看得到畫面、分組會收掉、關鏡頭會消失、同桌自動關閉', async () => {
  const { pages: [a, b, c], ids: [ia, ib, ic] } = await group(3);
  assert.deepEqual(await a.evaluate(() => room.video.start()), { ok: true });
  assert.deepEqual(await b.evaluate(() => room.video.start()), { ok: true });
  const plays = (p, id) => p.evaluate(async (id) => {
    const end = Date.now() + 15000;
    while (!room.video.streams[id] && Date.now() < end) await new Promise((r) => setTimeout(r, 50));
    const v = Object.assign(document.createElement('video'), { muted: true, autoplay: true, playsInline: true, srcObject: room.video.streams[id] });
    document.body.append(v);
    while (!(v.videoWidth && v.currentTime > 0.3) && Date.now() < end) await new Promise((r) => setTimeout(r, 50));
    return v.videoWidth > 0 && v.currentTime > 0.3;
  }, id);
  assert.deepEqual(await Promise.all([plays(b, ia), plays(c, ia), plays(a, ib), plays(c, ib)]), [true, true, true, true]);

  await a.evaluate((g) => room.setComms({ groups: g }), [[ia, ib], [ic]]);
  await until(c, () => Object.keys(room.video.streams).length === 0);
  assert.equal(await b.evaluate((id) => !!room.video.streams[id], ia), true);
  await a.evaluate(() => room.setComms({}));
  assert.equal(await plays(c, ia), true);

  await b.evaluate(() => room.video.stop());
  await until(c, (id) => !room.video.streams[id], ib);
  await talk(a);
  await a.evaluate(() => room.setSettings({ together: true }));
  await until(c, () => Object.keys(room.video.streams).length === 0);
  assert.deepEqual(await a.evaluate(() => [room.voice.joined, room.video.active]), [false, false]);
  await closeAll(a, b, c);
});

test('語音訊息：錄音、遊戲引擎把關、只給該收到的人、可播放', async () => {
  const { pages: [a, b, c], ids: [, , ic] } = await group(3);
  const send = (p, to) => p.evaluate(async (to) => {
    const rec = net.createClipRecorder();
    await rec.start();
    await new Promise((r) => setTimeout(r, 1200));
    const clip = await rec.stop();
    return { id: clip.clipId, ms: clip.ms, r: await room.sendClip(clip, { to }) };
  }, to);
  const lobby = await send(b, null);
  assert.equal(lobby.r.ok, true);
  await until(c, (id) => room.clips.has(id) && room.messages.some((m) => m.clipId === id), lobby.id);
  await c.evaluate((id) => net.createClipRecorder().play(room.clips.get(id)), lobby.id);

  await a.evaluate(() => { window.got = []; window.allow = true; room.onAction((id, x) => { got.push(x); return { ok: allow, error: 'nope' }; }); room.setLocked(true); });
  const secret = await send(b, ic);
  assert.equal(secret.r.ok, true);
  await until(c, (id) => room.clips.has(id), secret.id);
  assert.equal((await a.evaluate(() => got))[0].type, 'clip');
  await a.evaluate(() => { window.allow = false; });
  const denied = await send(b, null);
  assert.equal(denied.r.ok, false);
  assert.equal(await c.evaluate((id) => room.clips.has(id), denied.id), false);
  await closeAll(a, b, c);
});

test('八人通話全部接通', async () => {
  const { pages, ids } = await group(8);
  await Promise.all(pages.map((p) => talk(p)));
  await Promise.all(pages.map((p) => until(p, () => Object.values(room.voice.peers).filter((s) => s === 'connected').length === 7, null, 45000)));
  assert.equal(ids.length, 8);
  await closeAll(...pages);
});

test('十二人同時通話，每個人都收到其他十一人的聲音', async () => {
  const tones = Array.from({ length: 12 }, (_, i) => 400 + i * 150);
  const pages = await Promise.all(tones.map((tone) => h.device({ tone })));
  await Promise.all(pages.map((p) => p.route('**/assets/voice/**', (route) => route.fulfill({ status: 404 }))));
  const code = await host(pages[0], h.opts);
  await Promise.all(pages.slice(1).map((p) => join(p, h.opts, code)));
  await Promise.all(pages.map((p) => talk(p)));
  await Promise.all(pages.map((p) => until(p, () => Object.values(room.voice.peers).filter((s) => s === 'connected').length === 11, null, 45000)));
  const heard = await Promise.all(pages.map((p) => listen(p, tones, 3000)));
  heard.forEach(({ played }, i) => assert.deepEqual(played, tones.filter((_, k) => k !== i), `第 ${i} 位`));
  await closeAll(...pages);
});

test('兩邊網路無法直連時，加入會說明原因', async () => {
  const [a, b] = await Promise.all([h.device(), h.device()]);
  const code = await host(a, h.opts);
  const blocked = { ...h.opts, config: { iceServers: [], iceTransportPolicy: 'relay' } };
  assert.deepEqual(await join(b, blocked, code), { error: 'connect-failed' });
  await closeAll(a, b);
});
