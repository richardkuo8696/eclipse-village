import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KILL, killPlan, longPlan, revealTimes } from '../../src/shared/reveal.js';
import { nightOrder } from '../../src/ui/explain.js';

const samples = JSON.parse(readFileSync(new URL('../../src/engine/samples-long.json', import.meta.url)));
const view = (name) => samples[name].view ?? samples[name];

test('先演投票出局，再演獵人帶走的，全部演完才翻身分', () => {
  const result = { out: ['a', 'b'], shots: [{ hunter: 'b', target: 'a' }], swaps: [{}] };
  const kills = killPlan(result);
  assert.deepEqual(kills.map((k) => [k.id, k.kind]), [['b', 'vote'], ['a', 'shot']]);
  const times = revealTimes(result);
  assert.ok(kills.at(-1).at + KILL.end < times.swaps);
  assert.ok(times.swaps + times.swap < times.done);
});

test('多夜玩法：夜裡出局只有一種演法，看不出是被咬還是被毒', () => {
  const plan = longPlan({ phase: 'dawn', step: null, long: { news: ['a', 'b'] } });
  assert.deepEqual(plan.kills.map((k) => k.kind), ['bite', 'bite']);
  assert.ok(plan.kills.at(-1).at + KILL.end <= plan.ready);
});

test('多夜玩法：每一段演誰出局', () => {
  assert.deepEqual(longPlan(view('verdict-look')).kills.map((k) => k.kind), ['vote']);
  assert.equal(longPlan(view('dawn-look')), null); // 平安夜
  assert.equal(longPlan(view('dawn-shot-look')), null); // 等獵人選，剛才已經演過
  assert.equal(longPlan({ phase: 'dawn', step: { kind: 'after' }, long: { news: ['a'] } }).kills[0].kind, 'shot');
  assert.equal(longPlan({ phase: 'verdict', step: null, long: { news: ['a'], rush: true } }), null); // 快轉
  assert.deepEqual(killPlan(view('result').result), []); // 結束時不再演一次
});

test('多夜玩法的夜晚順序：女巫最後，沒有交換身分', () => {
  const { steps, idle } = nightOrder(view('day').deck, 'calm', true);
  assert.deepEqual(steps.map((s) => s.roles[0]), ['guard', 'werewolf', 'seer', 'witch']);
  assert.ok(steps.every((s) => !s.swap));
  assert.deepEqual(idle, ['hunter', 'villager']);
});
