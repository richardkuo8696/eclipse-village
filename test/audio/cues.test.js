import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createGame } from '../../src/engine/index.js';
import { countdownFor, cuesFor, duckFor, musicFor, personalAllowed, publicPart, REVEAL, stageOf } from '../../src/audio/cues.js';
import { LINES, LOOPS, PERSONAL, PUBLIC } from '../../src/audio/sounds.js';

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
test('一局會用到每一種夜晚提示，且都有檔案', () => {
  const { a } = listen(['a']);
  const cues = a.flatMap(([, , c, d]) => [...c, ...d]);
  const names = new Set(cues.map((c) => `${c.type}:${c.name}`));
  for (const n of ['sfx:nightfall', 'say:open', 'say:tap', 'say:tap-more', 'say:tap-lamp', 'say:look', 'say:dawn-lamp', 'say:vote', 'say:result', 'sfx:tick']) assert.ok(names.has(n), n);
  for (const c of cues) assert.ok({ sfx: PUBLIC, say: LINES, music: Object.keys(LOOPS) }[c.type].includes(c.name), c.name);
});
test('清單和檔案一一對應，總量不超過 3 MB', () => {
  const listed = [...Object.keys(LOOPS), ...PERSONAL, ...PUBLIC, ...LINES.map((l) => `say-${l}`)].map((n) => `${n}.mp3`);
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
test('揭曉的時間和介面一致，旁白不會搶先說出誰贏', () => {
  const read = (f) => readFileSync(new URL(`../../src/ui/${f}`, import.meta.url), 'utf8');
  const [out, swaps, done] = [...read('index.js').matchAll(/\bat\((\d+)/g)].map((m) => m[1] / 1000);
  const swap = read('app.js').match(/SWAP_MS = (\d+)/)[1] / 1000;
  assert.deepEqual({ out, swaps, done, swap }, REVEAL);
});
