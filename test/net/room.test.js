import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { host, join, startHarness, until } from './harness.js';

let h;
before(async () => { h = await startHarness(); });
after(() => h?.close());
const closeAll = (...pages) => Promise.all(pages.map((p) => p.context().close()));

test('開房、加入、名單、重名與錯誤房號', async () => {
  const [a, b, c] = await Promise.all([h.device(), h.device(), h.device()]);
  const code = await host(a, h.opts, '小明');
  assert.match(code, /^[A-Z2-9]{5}$/);
  const id = await join(b, h.opts, ` ${code.toLowerCase()} `, '小明');
  await until(a, () => room.players.length === 2);
  assert.deepEqual(await a.evaluate(() => room.players.map((p) => p.name)), ['小明', '小明2']);
  await until(b, () => room.players.length === 2);
  assert.equal(await b.evaluate(() => room.me.id), id);
  assert.equal(await b.evaluate(() => room.hostId), await a.evaluate(() => room.id));
  assert.deepEqual(await join(c, h.opts, 'ZZZZZ'), { error: 'room-not-found' });
  assert.deepEqual(await join(c, h.opts, 'abc'), { error: 'room-not-found' });
  await b.evaluate(() => room.leave());
  await until(a, () => room.players.length === 1);
  await closeAll(a, b, c);
});

test('加入時連線訊息遺失，會自動再試一次', async () => {
  const [host, guest] = await Promise.all([h.device(), h.device()]);
  const code = await host.evaluate(async (peerOptions) => { window.room = await net.createRoom({ name: '房主', peerOptions }); return room.code; }, h.opts);
  const joined = await guest.evaluate(async ({ peerOptions, code: c }) => {
    const send = WebSocket.prototype.send;
    let lost = 0;
    WebSocket.prototype.send = function (data) { if (!lost && String(data).includes('"OFFER"')) { lost++; return; } send.call(this, data); };
    window.room = await net.joinRoom({ code: c, name: '來賓', peerOptions });
    return { lost, status: room.status };
  }, { peerOptions: h.opts, code });
  assert.deepEqual(joined, { lost: 1, status: 'connected' });
  await host.waitForFunction(() => room.players.length === 2);
});

test('每人只收到自己的畫面，動作有回覆，設定會同步', async () => {
  const [a, b] = await Promise.all([h.device(), h.device()]);
  const code = await host(a, h.opts);
  const id = await join(b, h.opts, code);
  await a.evaluate(() => {
    window.got = [];
    room.onAction((pid, action) => { got.push([pid, action]); return action.bad ? { ok: false, error: 'nope' } : { ok: true }; });
    room.setViewProvider((pid) => ({ now: Date.now(), me: pid, secret: `card-${pid}` }));
    room.setSettings({ mode: 'classic' });
    for (let i = 0; i < 20; i++) room.pushViews();
  });
  await until(b, () => room.view && room.settings.mode === 'classic');
  assert.equal((await b.evaluate(() => room.view)).secret, `card-${id}`);
  assert.deepEqual(await b.evaluate(() => room.sendAction({ type: 'pick' })), { ok: true });
  assert.deepEqual(await b.evaluate(() => room.sendAction({ bad: 1 })), { ok: false, error: 'nope' });
  assert.equal((await a.evaluate(() => got))[0][0], id);
  const drift = await b.evaluate(() => Math.abs(room.now() - Date.now()));
  assert.ok(drift < 100);
  await closeAll(a, b);
});

test('聊天：密語不外洩、噤聲、分組、洗版限制、補發', async () => {
  const [a, b, c, d] = await Promise.all([h.device(), h.device(), h.device(), h.device()]);
  const code = await host(a, h.opts, 'A');
  const [ib, ic] = [await join(b, h.opts, code, 'B'), await join(c, h.opts, code, 'C')];
  const ia = await a.evaluate(() => room.id);
  const log = (p) => p.evaluate(() => room.messages.map((m) => m.text ?? (m.hidden ? '?' : m.kind)));

  assert.equal((await b.evaluate(() => room.sendChat({ text: '  嗨 ' }))).ok, true);
  assert.equal((await b.evaluate((to) => room.sendChat({ text: '秘密', to }), ic)).ok, true);
  await until(c, () => room.messages.length === 2);
  assert.deepEqual(await log(c), ['嗨', '秘密']);
  assert.deepEqual(await log(a), ['嗨', '?'], '房主的畫面也看不到別人的密語');

  await a.evaluate((id) => room.setComms({ silenced: [id] }), ib);
  assert.equal((await b.evaluate(() => room.sendChat({ text: 'x' }))).error, 'silenced');
  await a.evaluate((g) => room.setComms({ groups: g }), [[ia, ib], [ic]]);
  assert.equal((await b.evaluate((to) => room.sendChat({ text: 'x', to }), ic)).error, 'bad-target');
  assert.equal((await b.evaluate(() => room.sendChat({ text: '只有同組' }))).ok, true);
  await a.evaluate(() => { room.setComms({}); room.postChat({ from: null, text: '合併' }); });
  await until(c, () => room.messages.at(-1).text === '合併');
  assert.deepEqual(await log(c), ['嗨', '秘密', '合併']);

  await join(d, h.opts, code, 'D');
  assert.deepEqual(await log(d), ['嗨', '?', '合併'], '晚到的人補得到公開內容');
  const errors = await c.evaluate(async () => (await Promise.all(Array.from({ length: 10 }, () => room.sendChat({ text: 'spam' })))).map((r) => r.error));
  assert.ok(errors.includes('too-fast'));
  assert.equal((await c.evaluate(() => room.sendChat({ text: 'x'.repeat(500) }))).error, 'too-long');
  await closeAll(a, b, c, d);
});

test('來賓重新整理、斷網後坐回原位，動作不遺失也不重複', async () => {
  const [a, b, c] = await Promise.all([h.device(), h.device(), h.device()]);
  const code = await host(a, h.opts);
  const id = await join(b, h.opts, code, '阿寶');
  await a.evaluate(() => {
    window.got = [];
    room.onAction((pid, x) => { got.push(x.n); });
    room.setViewProvider((pid) => ({ me: pid }));
    room.setLocked(true);
  });
  assert.deepEqual(await join(c, h.opts, code), { error: 'in-progress' });

  await b.reload();
  await until(a, (id) => !room.players.find((p) => p.id === id).online, id);
  assert.equal(await b.evaluate(async (o) => { window.room = await net.restoreRoom({ peerOptions: o }); return room.id; }, h.opts), id);
  await until(b, (id) => room.view?.me === id, id);

  // 直接切斷資料通道，斷線期間送出的動作要在重連後補送一次。
  await a.evaluate(() => { for (const list of Object.values(room.signal.peer.connections)) list.forEach((x) => x.close()); });
  await until(b, () => room.status === 'reconnecting');
  const replies = await b.evaluate(() => Promise.all([1, 2, 3].map((n) => room.sendAction({ n }))));
  assert.ok(replies.every((r) => r.ok));
  assert.deepEqual(await a.evaluate(() => got), [1, 2, 3]);

  // 分頁被手機關掉後，從邀請連結重新加入。
  await b.goto('about:blank');
  await b.goto(`${h.origin}/`);
  await b.evaluate(() => sessionStorage.clear());
  assert.equal(await join(b, h.opts, code, '別的名字'), id);
  await closeAll(a, b, c);
});

test('同一台裝置開兩個分頁會是兩位玩家', async () => {
  const [a, b] = await Promise.all([h.device(), h.device()]);
  const code = await host(a, h.opts);
  const first = await join(b, h.opts, code);
  const b2 = await b.context().newPage();
  await b2.goto(`${h.origin}/`);
  assert.notEqual(await join(b2, h.opts, code), first);
  await until(a, () => room.players.filter((p) => p.online).length === 3);
  await closeAll(a, b);
});

test('房主重新整理後，整局接續', async () => {
  const [a, b] = await Promise.all([h.device(), h.device()]);
  const code = await host(a, h.opts);
  await join(b, h.opts, code);
  await a.evaluate(() => { room.addBot(); room.setLocked(true); room.saveState({ round: 7 }); });
  await b.evaluate(() => room.sendChat({ text: '還在嗎' }));
  await a.reload();
  await until(b, () => room.status === 'reconnecting');
  const back = await a.evaluate(async (o) => {
    window.room = await net.restoreRoom({ peerOptions: o });
    return { code: room.code, state: room.appState, n: room.players.length, chat: room.messages[0].text };
  }, h.opts);
  assert.deepEqual(back, { code, state: { round: 7 }, n: 3, chat: '還在嗎' });
  await until(b, () => room.status === 'connected');
  await a.evaluate(() => room.leave());
  await until(b, () => room.status === 'closed');
  await closeAll(a, b);
});

test('移除玩家後不能再進來', async () => {
  const [a, b] = await Promise.all([h.device(), h.device()]);
  const code = await host(a, h.opts);
  const id = await join(b, h.opts, code);
  const reason = b.evaluate(() => new Promise((r) => room.on('closed', r)));
  await a.evaluate((id) => room.removePlayer(id), id);
  assert.equal(await reason, 'removed');
  assert.equal(await a.evaluate(() => room.players.length), 1);
  await closeAll(a, b);
});

test('配對服務中斷時，已連上的人照常玩；恢復後新的人進得來', async () => {
  const [a, b, c] = await Promise.all([h.device(), h.device(), h.device()]);
  const code = await host(a, h.opts);
  await join(b, h.opts, code);
  await h.stopPeerServer();
  await until(a, () => !room.signal.online);
  assert.equal((await b.evaluate(() => room.sendChat({ text: '還通' }))).ok, true);
  await h.restartPeerServer();
  await until(a, () => room.signal.online, null, 40000);
  assert.equal(typeof await join(c, h.opts, code), 'string');
  await closeAll(a, b, c);
});

test('同桌：11 支手機同時加入，第 13 位被擋下', async () => {
  const pages = await Promise.all(Array.from({ length: 13 }, () => h.device()));
  const code = await host(pages[0], h.opts);
  await pages[0].evaluate(() => room.setSettings({ together: true }));
  const t = Date.now();
  const ids = await Promise.all(pages.slice(1, 12).map((p, i) => join(p, h.opts, code, `玩家${i}`)));
  console.log(`11 人同時加入用了 ${Date.now() - t} ms`);
  assert.equal(new Set(ids).size, 11);
  assert.ok(ids.every((id) => typeof id === 'string'));
  assert.deepEqual(await join(pages[12], h.opts, code), { error: 'full' });
  await until(pages[5], () => room.players.length === 12 && room.settings.together);
  await closeAll(...pages);
});
