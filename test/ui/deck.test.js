import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { deckInfo } from '../../src/ui/explain.js';

const samples = JSON.parse(readFileSync(new URL('../../src/engine/samples-long.json', import.meta.url)));
const view = (name) => samples[name].view ?? samples[name];

test('一夜玩法：數得出狼人和蓋在中間的牌，爪牙不算狼人', () => {
  const v = { deck: ['werewolf', 'werewolf', 'minion', 'seer', 'villager', 'villager'], players: [{ id: 'a' }, { id: 'b' }, { id: 'c' }] };
  const d = deckInfo(v);
  assert.equal(d.wolves, 2); assert.equal(d.others, 4); assert.equal(d.hidden, 3);
  assert.equal(d.roles.find((r) => r.id === 'villager').n, 2);
});

test('狼人殺：扣掉已公布出局的人，活人和出局的人看到的一樣', () => {
  for (const name of ['day', 'out-day', 'result']) {
    const v = view(name); const d = deckInfo(v);
    const out = v.players.filter((p) => p.out);
    assert.equal(d.left, v.players.length - out.length);
    assert.equal(d.wolves, v.deck.filter((r) => r === 'werewolf').length - out.filter((p) => p.out.role === 'werewolf').length);
    assert.equal(d.hidden, 0);
  }
});
