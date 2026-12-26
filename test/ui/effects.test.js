import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_EFFECT, EFFECTS, EFFECT_IDS, botEffect, cleanEffect } from '../../src/shared/effects.js';

test('別人傳來的特效只收認得的，其他換成預設', () => {
  for (const id of EFFECT_IDS) assert.equal(cleanEffect(id), id);
  for (const bad of [undefined, null, '', 'constructor', '__proto__', 3, {}, ['moon'], '<img>']) assert.equal(cleanEffect(bad), DEFAULT_EFFECT);
});

test('每種特效的形狀都不同，電腦玩家會輪流用', () => {
  assert.equal(new Set(EFFECT_IDS.map((id) => EFFECTS[id].shape)).size, EFFECT_IDS.length);
  assert.equal(new Set(EFFECT_IDS.map((_, i) => botEffect(i))).size, EFFECT_IDS.length);
});
