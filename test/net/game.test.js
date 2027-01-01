// 整個遊戲從畫面操作：按真的按鈕，量真的聲音和畫面。
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { listen, startHarness, until } from './harness.js';

let h;
before(async () => { h = await startHarness({ app: !process.env.LIVE_URL }); });
after(() => h?.close());

const TONES = [500, 800, 1100, 1400];
const press = (p, guide) => p.click(`[data-guide=${guide}]`);
const state = (p, fn, arg) => p.evaluate(`(${fn})(__game.store.get(), ${JSON.stringify(arg ?? null)})`);
const noAi = (p) => p.route('**/assets/voice/**', (r) => r.fulfill({ status: 404 }));

async function village(n, options = {}) {
  const pages = [];
  for (let i = 0; i < n; i++) {
    const p = await h.device({ tone: TONES[i], ...options });
    if (!options.speech) await noAi(p);
    pages.push(p);
  }
  await pages[0].goto(h.gameUrl);
  await pages[0].fill('[aria-label="你的名字"]', 'P0');
  await press(pages[0], 'create');
  const code = await pages[0].textContent('button.code');
  await Promise.all(pages.slice(1).map((p, i) => enter(p, code, `P${i + 1}`)));
  await until(pages[0], (n) => __game.store.get().room.players.length === n, n);
  return { pages, code };
}
async function enter(p, code, name) {
  await p.goto(`${h.gameUrl}#${code}`);
  await p.fill('[aria-label="你的名字"]', name);
  await press(p, 'join');
  await p.waitForSelector('.acts [data-guide=mic], .tabs [data-guide=mic]');
}
/** 等到聽到的剛好是這些人。expect 是座位編號。 */
async function hears(p, expect, what) {
  const want = expect.map((i) => TONES[i]);
  let got;
  for (let i = 0; i < 14; i++) {
    got = await listen(p, TONES);
    if (JSON.stringify(got.played) === JSON.stringify(want)) return got;
  }
  assert.deepEqual(got.played, want, what);
  return got;
}
/** 網路上收到的也只能有這些人：證明沒說話的人真的停送，而不是喇叭靜音。 */
async function receives(p, expect, what) {
  await hears(p, expect, what);
  assert.deepEqual((await listen(p, TONES)).received, expect.map((i) => TONES[i]), what);
}
const phaseOf = (p) => state(p, (s) => s.view?.phase ?? null);
/** 把房主的時鐘往前撥，直到指定階段。 */
async function skipTo(pages, phase) {
  for (let i = 0; i < 400; i++) {
    if (await phaseOf(pages[0]) === phase) break;
    await pages[0].evaluate(() => { __skip += 2000; });
    await pages[0].waitForTimeout(60);
  }
  await Promise.all(pages.map((p) => until(p, (ph) => __game.store.get().view?.phase === ph, phase)));
}

test('大廳通話：沒開麥克風也聽得到，靜音真的停送，離開再加入', async () => {
  const { pages, code } = await village(3);
  const [a, b, c] = pages;
  await press(a, 'mic');
  await Promise.all([hears(b, [0]), hears(c, [0]), hears(a, [])]);
  await press(b, 'mic');
  await Promise.all([hears(a, [1]), hears(b, [0]), hears(c, [0, 1])]);
  await press(a, 'mic');
  await Promise.all([receives(b, [], '靜音後停送'), receives(c, [1], '靜音後停送')]);
  await press(a, 'mic');
  await Promise.all([hears(b, [0]), hears(c, [0, 1])]);

  await c.click('[aria-label="離開"]');
  await until(a, () => __game.store.get().room.players.length === 2);
  assert.equal(await c.evaluate(() => document.querySelectorAll('audio').length), 0);
  await enter(c, code, 'P2');
  await press(c, 'mic');
  await Promise.all([hears(c, [0, 1]), hears(a, [1, 2]), hears(b, [0, 2])]);
  await Promise.all(pages.map((p) => p.context().close()));
});

test('雙營火與夜晚：夜裡沒聲音，白天只聽到同組，60 秒後合併', async () => {
  const { pages } = await village(4);
  const [a] = pages;
  await Promise.all(pages.map((p) => press(p, 'mic')));
  await Promise.all(pages.map((p, i) => hears(p, [0, 1, 2, 3].filter((x) => x !== i))));
  for (let i = 0; i < 4; i++) await a.click('[aria-label="加電腦"]');
  await a.click('[aria-label="設定"]');
  await a.click('text=月蝕夜');
  await a.click('text=雙營火');
  await a.click('[aria-label="關閉"]');
  await press(a, 'start');
  await skipTo(pages, 'night');
  await Promise.all(pages.map((p) => receives(p, [], '夜晚停送')));

  await skipTo(pages, 'day');
  const fires = await state(a, (s) => s.view.players.map((p) => [p.id, p.fire]));
  const hushed = await state(a, (s) => s.view.players.filter((p) => p.silenced).map((p) => p.id));
  const ids = await Promise.all(pages.map((p) => state(p, (s) => s.room.me)));
  const fire = ids.map((id) => fires.find(([x]) => x === id)[1]);
  const talks = (i) => !hushed.includes(ids[i]);
  assert.ok(fire.every((f) => f === 0 || f === 1));
  console.log('營火分組', fire, '被噤聲', ids.map((_, i) => !talks(i)));
  const others = (i, same) => [0, 1, 2, 3].filter((x) => x !== i && talks(x) && (!same || fire[x] === fire[i]));
  await Promise.all(pages.map((p, i) => receives(p, others(i, true), `營火 P${i}`)));
  await a.evaluate(() => { __skip += 61000; });
  await Promise.all(pages.map((p, i) => hears(p, [0, 1, 2, 3].filter((x) => x !== i), `合併 P${i}`)));
  await Promise.all(pages.map((p) => p.context().close()));
});

test('被噤聲狼選中：真的停送，40 秒後恢復', async () => {
  const { pages } = await village(3);
  const [a] = pages;
  for (let i = 0; i < 2; i++) await a.click('[aria-label="加電腦"]');
  await Promise.all(pages.map((p) => press(p, 'mic')));
  await press(a, 'start');
  await skipTo(pages, 'day');
  // 噤聲狼選誰要看運氣，直接在存檔裡指定 P1，其餘照正常流程。
  const b = await state(pages[1], (s) => s.room.me);
  await a.evaluate((id) => {
    const saved = __game.host.serialize();
    const game = { ...JSON.parse(saved.game), silenced: [id], silencedUntil: Date.now() + 40000 };
    __game.host.dispose();
    __game.host.restore({ ...saved, game: JSON.stringify(game) });
  }, b);
  await Promise.all([receives(a, [2], '噤聲後停送'), receives(pages[2], [0], '噤聲後停送'), hears(pages[1], [0, 2])]);
  assert.equal(await pages[1].isDisabled('.acts [data-guide=mic]'), true);
  await a.evaluate(() => { __skip += 41000; });
  await Promise.all([hears(a, [1, 2]), hears(pages[2], [0, 1])]);
  await Promise.all(pages.map((p) => p.context().close()));
});

/** 畫面是真的在動，不是只有連上。 */
const watches = (p, name) => p.waitForFunction((name) => {
  const tag = [...document.querySelectorAll('.tag')].find((t) => t.querySelector('.nm')?.textContent.startsWith(name));
  const v = tag?.querySelector('video');
  return v && v.videoWidth > 0 && v.currentTime > 0.5 && !v.paused;
}, name, { timeout: 20000, polling: 200 }).catch(async (err) => {
  console.log(name, JSON.stringify(await p.evaluate(() => ({
    me: __game.store.get().room?.me, players: __game.store.get().room?.players, streams: Object.keys(__game.store.get().video.streams), net: __game.store.get().net,
    tags: [...document.querySelectorAll('.tag')].map((t) => [t.querySelector('.nm')?.textContent, ...[...t.querySelectorAll('video')].map((v) => [v.videoWidth, v.currentTime, v.paused, v.readyState])]),
  }))));
  throw err;
});
const cast = (p) => p.evaluate(() => document.querySelectorAll('video.cast').length);

test('視訊：對方名牌上看得到會動的畫面，關掉就消失；同桌自動全關', async () => {
  const { pages } = await village(3);
  const [a, b, c] = pages;
  await press(a, 'camera');
  await press(b, 'camera');
  await Promise.all([watches(a, 'P1'), watches(b, 'P0'), watches(c, 'P0'), watches(c, 'P1'), watches(a, '你')]);
  await press(b, 'camera');
  await until(c, () => document.querySelectorAll('video.cast').length === 1);
  await press(a, 'mic');
  await hears(c, [0]);

  await a.click('[aria-label="設定"]');
  await a.click('text=同桌');
  await Promise.all(pages.map((p) => until(p, () => !document.querySelector('video.cast') && !document.querySelector('audio'))));
  assert.equal(await state(a, (s) => s.voice.mic), false, '按鈕要跟著變回關閉');
  assert.equal(await a.evaluate(() => __mics.every((t) => t.readyState === 'ended')), true, '麥克風要真的放掉');
  await a.click('text=遠端');
  await a.click('[aria-label="關閉"]');
  await press(b, 'mic');
  await Promise.all([hears(a, [1]), hears(c, [1])]);
  assert.equal(await cast(c), 0);
  await Promise.all(pages.map((p) => p.context().close()));
});

test('大廳文字、遊戲中的悄悄話與語音訊息', async () => {
  const { pages } = await village(3);
  const [a, b, c] = pages;
  const say = async (p, text) => { await p.fill('[aria-label="訊息"]', text); await p.click('[aria-label="送出"]'); };
  const sees = (p, text) => p.waitForFunction((t) => document.querySelector('.log')?.textContent.includes(t), text, { timeout: 8000 });
  await Promise.all(pages.map((p) => press(p, 'chat')));
  await say(b, '大家好');
  await Promise.all(pages.map((p) => sees(p, '大家好')));
  await Promise.all(pages.map((p) => p.click('.sheet [aria-label="關閉"]')));

  await press(a, 'start');
  await skipTo(pages, 'day');
  await Promise.all(pages.map((p) => press(p, 'chat')));
  await b.click('.tos >> text=P2');
  await say(b, '只有你知道');
  await sees(c, '只有你知道');
  await say(c, '公開發言');
  await Promise.all(pages.map((p) => sees(p, '公開發言')));
  assert.equal(await a.evaluate(() => document.body.textContent.includes('只有你知道')), false, '別人看不到悄悄話');
  await Promise.all(pages.map((p) => p.click('.sheet [aria-label="關閉"]')));

  await press(b, 'chat'); // 錄音收在對話面板裡
  const rec = await b.waitForSelector('[data-guide=clip]');
  await rec.dispatchEvent('pointerdown', { pointerId: 1 });
  await until(b, () => __game.store.get().recording);
  await b.waitForTimeout(1500);
  await rec.dispatchEvent('pointerup', { pointerId: 1 });
  await Promise.all([a, c].map((p) => until(p, () => __game.store.get().view.log.some((l) => l.kind === 'clip'))));
  await press(c, 'chat');
  await c.evaluate(() => {
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () { this.addEventListener('ended', () => { window.__heard = this.duration; }); return play.call(this); };
  });
  await c.click('.log button.clip');
  await until(c, () => window.__heard > 0.8);

  // 快按一下：不能留下一支一直在錄的麥克風。
  await rec.dispatchEvent('pointerdown', { pointerId: 1 });
  await rec.dispatchEvent('pointerup', { pointerId: 1 });
  await b.waitForTimeout(800);
  assert.equal(await state(b, (s) => s.recording), false);
  assert.equal(await b.evaluate(() => __mics.every((t) => t.readyState === 'ended')), true);
  await Promise.all(pages.map((p) => p.context().close()));
});

test('遊戲中重新整理、斷線、房主重新整理後，通話都能恢復', async () => {
  const { pages } = await village(3);
  const [a, b, c] = pages;
  await Promise.all(pages.map((p) => press(p, 'mic')));
  await press(a, 'start');
  await skipTo(pages, 'day');
  await Promise.all(pages.map((p, i) => hears(p, [0, 1, 2].filter((x) => x !== i))));

  const me = await state(b, (s) => s.room.me);
  await b.reload();
  await until(b, (me) => __game.store.get().view?.phase === 'day' && __game.store.get().room.me === me, me);
  await b.mouse.click(195, 300);
  await hears(b, [0, 2], '重新整理後自動收聽');
  await press(b, 'mic');
  await Promise.all([hears(a, [1, 2]), hears(c, [0, 1])]);

  await a.reload();
  await b.waitForSelector('.offline');
  await until(a, () => __game.store.get().view?.phase === 'day', null, 60000);
  await Promise.all([b, c].map((p) => until(p, () => !document.querySelector('.offline'), null, 30000)));
  await a.mouse.click(195, 300);
  await press(a, 'mic');
  await Promise.all(pages.map((p, i) => hears(p, [0, 1, 2].filter((x) => x !== i), `房主回來後 P${i}`)));
  await Promise.all(pages.map((p) => p.context().close()));
});

test('拒絕麥克風和鏡頭時有說明，仍聽得到別人', async () => {
  const { pages } = await village(2);
  const [a, b] = pages;
  await b.evaluate(() => { navigator.mediaDevices.getUserMedia = async () => { throw new DOMException('', 'NotAllowedError'); }; });
  await press(b, 'mic');
  await b.waitForSelector('.toast >> text=麥克風沒有取得授權');
  await press(b, 'camera');
  await b.waitForSelector('.toast >> text=鏡頭沒有取得授權');
  await press(a, 'mic');
  await hears(b, [0]);
  await Promise.all(pages.map((p) => p.context().close()));
});

test('真的人聲經過 AI 去雜音後，對方仍聽得清楚', async () => {
  const { pages } = await village(2, { speech: 'assets/audio/say-dawn-lamp.mp3' });
  const [a, b] = pages;
  await press(a, 'mic');
  const loud = await b.evaluate(async () => {
    const end = performance.now() + 15000;
    let el;
    while (!(el = document.querySelector('audio')?.srcObject) && performance.now() < end) await new Promise((r) => setTimeout(r, 100));
    const ctx = new AudioContext();
    const node = ctx.createAnalyser();
    ctx.createMediaStreamSource(el).connect(node);
    const x = new Float32Array(node.fftSize);
    let sum = 0;
    let n = 0;
    for (let i = 0; i < 120; i++) {
      node.getFloatTimeDomainData(x);
      for (const v of x) { sum += v * v; n++; }
      await new Promise((r) => setTimeout(r, 50));
    }
    return Math.sqrt(sum / n);
  });
  console.log('對方收到的平均音量', loud.toFixed(3));
  assert.ok(loud > 0.01);
  await Promise.all(pages.map((p) => p.context().close()));
});
