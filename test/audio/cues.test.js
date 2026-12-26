import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { createGame } from '../../src/engine/index.js';
import { countdownFor, cuesFor, duckFor, musicFor, personalAllowed, publicPart, stageOf } from '../../src/audio/cues.js';
import { KILL, killPlan, revealTimes } from '../../src/shared/reveal.js';
import { INTRO, LINES, LOOPS, PERSONAL, PUBLIC } from '../../src/audio/sounds.js';

const DIR = new URL('../../docs/assets/audio/', import.meta.url);
const players = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => ({ id, name: id, isBot: false }));

/** 跑完一局，記下某位玩家的裝置會播的所有聲音 */
function listen(ids, { mode = 'eclipse', seed = 3, together = false } = {}) {
  const game = createGame({ players, mode, moon: 'random', seed });
  const heard = Object.fromEntries(ids.map((id) => [id, []]));
  const prev = {};
  const room = (me) => ({ players, me, hostId: 'a', together });
  for (const id of ids) prev[id] = publicPart({ room: room(id), view: null });
  game.start(0);
  for (let now = 0; now < 900_000; now += 250) {
    game.tick(now);
    for (const id of ids) {
      const next = publicPart({ room: room(id), view: game.viewFor(id, now) });
      if (stageOf(prev[id]) !== stageOf(next)) heard[id].push([now, musicFor(next), cuesFor(prev[id], next), countdownFor(next)]);
      prev[id] = next;
    }
    if (prev[ids[0]].phase === 'result') return heard;
  }
  throw new Error('沒有玩到結果');
}

test('不論拿到什麼角色，聲音和時間都完全相同', () => {
  for (const mode of ['first', 'eclipse', 'classic', 'chaos']) {
    for (let seed = 1; seed <= 5; seed++) {
      const heard = listen(players.map((p) => p.id), { mode, seed });
      for (const { id } of players) assert.deepEqual(heard[id], heard.a, `${mode} ${seed} ${id}`);
    }
  }
});
test('同桌時只有房主的裝置播放音樂、旁白和公開音效', () => {
  const { a, b } = listen(['a', 'b'], { together: true });
  assert.ok(a.some(([, music]) => music) && a.some(([, , cues]) => cues.length));
  assert.ok(b.every(([, music, cues, count]) => !music && !cues.length && !count.length));
});
test('同桌的夜晚，所有裝置都沒有操作音效', () => {
  assert.equal(personalAllowed({ together: true, phase: 'night' }), false);
  assert.equal(personalAllowed({ together: true, phase: 'vote' }), true);
  assert.equal(personalAllowed({ together: false, phase: 'night' }), true);
});
/** 玩一局多夜玩法。真人都不動手，由時間推進；bots 是電腦 */
function listenLong(seed, { n = 10, humans = 3, rush = false } = {}) {
  const people = Array.from({ length: n }, (_, i) => ({ id: `x${i}`, name: `x${i}`, isBot: i >= humans }));
  const ids = people.map((p) => p.id);
  const game = createGame({ players: people, mode: 'long', seed });
  const part = (id, now) => publicPart({ room: { players: people, me: id, hostId: 'x0', together: false }, view: game.viewFor(id, now) });
  const heard = Object.fromEntries(ids.map((id) => [id, []]));
  game.start(0);
  const prev = Object.fromEntries(ids.map((id) => [id, publicPart({ room: { players: people, me: id, hostId: 'x0' }, view: null })]));
  let rushed = false;
  for (let now = 0; now < 9_000_000; now += 250) {
    game.tick(now);
    if (rush && !rushed && game.viewFor('x0', now).long.canRush) rushed = game.act('x0', { type: 'rush' }, now).ok;
    for (const id of ids) {
      const next = part(id, now);
      if (stageOf(prev[id]) !== stageOf(next)) heard[id].push({ now, rushed, stage: stageOf(next), fell: next.long.fell, music: musicFor(next), cues: cuesFor(prev[id], next), count: countdownFor(next) });
      prev[id] = next;
    }
    if (prev.x0.phase === 'result') return heard;
  }
  throw new Error('沒有玩到結果');
}
const lines = (entry) => entry.cues.filter((c) => c.type === 'say').map((c) => c.name);

test('多夜玩法：不論角色、是否出局，聲音完全相同，且每句都用得到', () => {
  const said = new Set();
  for (let seed = 1; seed <= 24; seed++) {
    const heard = listenLong(seed, { n: 6 + (seed % 7) });
    for (const id of Object.keys(heard)) assert.deepEqual(heard[id], heard.x0, `${seed} ${id}`);
    heard.x0.flatMap(lines).forEach((l) => said.add(l));
    for (const c of heard.x0.flatMap((e) => e.cues)) assert.ok({ sfx: PUBLIC, say: LINES, music: Object.keys(LOOPS) }[c.type].includes(c.name), c.name);
  }
  for (const l of ['open', 'night-again', 'dawn-out', 'dawn-safe', 'verdict-out', 'verdict-none', 'shot', 'finish']) assert.ok(said.has(l), l);
  assert.ok(said.has('shot-out') || said.has('shot-none'));
  assert.ok(!['result', 'dawn', 'dawn-lamp', 'tap-lamp'].some((l) => said.has(l)));
});
test('多夜玩法：每晚只宣布一次天黑，出局與否說得正確', () => {
  for (let seed = 1; seed <= 8; seed++) {
    const all = listenLong(seed).x0;
    all.forEach((e, i) => {
      const first = e.stage.startsWith('night') && !all[i - 1].stage.startsWith('night');
      assert.equal(e.cues.some((c) => c.name === 'nightfall'), first, e.stage);
      const expected = { dawn: ['dawn-safe', 'dawn-out'], verdict: ['verdict-none', 'verdict-out'], 'dawn::after': ['shot-none', 'shot-out'], 'verdict::after': ['shot-none', 'shot-out'] }[e.stage];
      if (expected) assert.deepEqual(lines(e), [expected[Number(e.fell)]]);
    });
  }
});
test('多夜玩法：快轉時不播提示，到結局才恢復', () => {
  let checked = 0;
  for (let seed = 1; seed <= 12; seed++) {
    const fast = listenLong(seed, { humans: 1, rush: true }).x0.filter((e) => e.rushed);
    for (const e of fast) {
      if (e.stage === 'result') assert.ok(lines(e).includes('finish'));
      else { assert.equal(e.music, 'night'); assert.deepEqual([...e.cues, ...e.count], []); checked++; }
    }
  }
  assert.ok(checked > 0);
});
test('一局會用到每一種夜晚提示，且都有檔案', () => {
  const { a } = listen(['a']);
  const cues = a.flatMap(([, , c, d]) => [...c, ...d]);
  const names = new Set(cues.map((c) => `${c.type}:${c.name}`));
  for (const n of ['sfx:nightfall', 'say:open', 'say:tap', 'say:tap-more', 'say:tap-lamp', 'say:look', 'say:dawn-lamp', 'say:vote', 'say:result', 'sfx:tick']) assert.ok(names.has(n), n);
  for (const c of cues) assert.ok({ sfx: PUBLIC, say: LINES, music: Object.keys(LOOPS) }[c.type].includes(c.name), c.name);
});
test('清單和檔案一一對應，總量不超過 3 MB', () => {
  const listed = [...Object.keys(LOOPS), ...PERSONAL, ...PUBLIC, ...[...LINES, ...INTRO].map((l) => `say-${l}`)].map((n) => `${n}.mp3`);
  for (const f of listed) assert.ok(existsSync(new URL(f, DIR)), f);
  assert.deepEqual(readdirSync(DIR).sort(), listed.sort());
  assert.ok(listed.reduce((n, f) => n + statSync(new URL(f, DIR)).size, 0) < 3e6);
});
test('中途加入或重新整理時不補播提示', () => {
  const now = publicPart({ room: { players, me: 'b', hostId: 'a' }, view: { phase: 'day', now: 0, endsAt: 60000, players: [] } });
  assert.deepEqual(cuesFor(null, now), []);
  assert.deepEqual(cuesFor(publicPart({ room: null, view: null }), now), []);
});
test('有人說話時壓低音樂，錄音時安靜', () => {
  assert.equal(duckFor({}, false), 1);
  assert.ok(duckFor({ voice: { levels: { a: 0.5 } } }, false) < 0.3);
  assert.equal(duckFor({ recording: true }, false), 0);
  assert.equal(duckFor({ voice: { mic: true, levels: { a: 0.5 } } }, false), 0);
});
test('新手玩法不提到燈', () => {
  for (const seed of [1, 2, 3]) {
    const said = listen(['a'], { mode: 'first', seed }).a.flatMap(([, , cues]) => cues.map((c) => c.name));
    assert.ok(said.includes('dawn') && !said.some((n) => n.endsWith('-lamp')));
  }
});
test('沒有倒數時不排倒數提示', () => {
  assert.deepEqual(countdownFor(publicPart({ room: null, view: { phase: 'day', now: 0, endsAt: null, players: [] } })), []);
});
/** 某個公開狀態從前一個階段進來時的聲音 */
const enter = (view, from = 'vote') => cuesFor(
  publicPart({ room: null, view: { phase: from, now: 0, endsAt: null, players: [] } }),
  publicPart({ room: null, view: { now: 0, endsAt: null, players: [], ...view } }));
const at = (cues, name) => cues.filter((c) => c.name === name).map((c) => c.at);

test('結果畫面：擊殺照種類和時間表播，公布勝負不早於畫面', () => {
  const result = { winners: ['village'], out: ['b', 'a'], shots: [{ target: 'b' }], swaps: [{}, {}], final: {} };
  const cues = enter({ phase: 'result', result });
  const plan = killPlan(result);
  const times = revealTimes(result);
  assert.deepEqual(at(cues, 'kill-vote'), [plan[0].at]);
  assert.deepEqual(at(cues, 'kill-shot'), [plan[1].at]);
  assert.equal(at(cues, 'swap').length, 2);
  assert.ok(at(cues, 'win-village')[0] >= times.done && at(cues, 'village').every((t) => t >= times.done));
  const long = { ...result, history: [] };
  const end = enter({ phase: 'result', result: long, long: { news: ['a'], rush: false } });
  assert.ok(!end.some((c) => c.name.startsWith('kill-')));
  assert.ok(at(end, 'win-village')[0] >= revealTimes(long).done && at(end, 'win-village')[0] < revealTimes(long).done + 0.5);
});
test('多夜玩法：命中之後旁白才說有人出局；夜裡死因一律相同', () => {
  for (const [view, kill, line] of [
    [{ phase: 'dawn' }, 'kill-bite', 'dawn-out'],
    [{ phase: 'verdict' }, 'kill-vote', 'verdict-out'],
    [{ phase: 'verdict', step: { kind: 'after' } }, 'kill-shot', 'shot-out'],
  ]) {
    const cues = enter({ ...view, long: { news: ['a', 'b', 'c', 'd'], rush: false } });
    const kills = at(cues, kill);
    assert.equal(kills.length, 3, '第三個以後一起倒下，只播一聲');
    assert.ok(at(cues, line)[0] > kills[0] + KILL.hit);
    assert.ok(!cues.some((c) => c.name === 'kill-poison'));
  }
});
