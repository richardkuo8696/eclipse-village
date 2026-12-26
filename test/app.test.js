import { test } from 'node:test';
import assert from 'node:assert/strict';
import { commsFrom } from '../src/app/host.js';

const fake = (views) => ({ viewFor: (id) => views[id] });
const view = (id, phase, { canVoice = true, fire = null } = {}) =>
  ({ phase, comms: { canVoice }, players: [{ id, fire }] });
const ids = [{ id: 'a' }, { id: 'b' }];

test('夜晚關閉語音', () => {
  assert.equal(commsFrom(fake({ a: view('a', 'night'), b: view('b', 'night') }), ids).voice, false);
});
test('白天被噤聲的人列入 silenced', () => {
  const c = commsFrom(fake({ a: view('a', 'day', { canVoice: false }), b: view('b', 'day') }), ids);
  assert.equal(c.voice, true);
  assert.deepEqual(c.silenced, ['a']);
});
test('雙營火時分組', () => {
  const c = commsFrom(fake({ a: view('a', 'day', { fire: 0 }), b: view('b', 'day', { fire: 1 }) }), ids);
  assert.deepEqual(c.groups, [['a'], ['b']]);
});
test('同桌時白天也不開語音', () => {
  const c = commsFrom(fake({ a: view('a', 'day'), b: view('b', 'day') }), ids, { together: true });
  assert.equal(c.voice, false);
});
