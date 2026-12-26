import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newerVersion } from '../src/app/update.js';
import { ROLES, setRoleNames, cleanRoleNames } from '../src/shared/roles.js';
import { commsFrom, createHost, fitMode } from '../src/app/host.js';

const fake = (views) => ({ viewFor: (id) => views[id] });
const view = (id, phase, { canVoice = true, fire = null } = {}) =>
  ({ phase, comms: { canVoice }, players: [{ id, fire }] });
const ids = [{ id: 'a' }, { id: 'b' }];

test('夜晚關閉語音和鏡頭', () => {
  const c = commsFrom(fake({ a: view('a', 'night'), b: view('b', 'night') }), ids);
  assert.equal(c.voice, false);
  assert.equal(c.video, false);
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
test('人數不合的模式會換成預設模式', () => {
  assert.equal(fitMode('bloodfeast', 4), 'first');
  assert.equal(fitMode('bloodfeast', 8), 'bloodfeast');
});
test('1 位真人加電腦能玩完整局，斷線代打，再玩一局累計分數，並能還原', (t) => {
  t.mock.timers.enable({ apis: ['setInterval'] });
  let clock = 0;
  const host = createHost({ now: () => clock, onChange() {}, seed: () => 7 });
  const players = ['me', 'b1', 'b2', 'b3', 'b4'].map((id) => ({ id, name: id, isBot: id !== 'me' }));
  const run = () => {
    host.start({ players, mode: 'first', moon: 'calm' });
    host.syncOnline(players.map((p) => ({ ...p, online: p.id !== 'me' })));
    for (let i = 0; i < 6000 && !host.viewFor('me').result; i++) { clock += 250; t.mock.timers.tick(250); }
    return host.viewFor('me').result;
  };
  const first = run();
  assert.ok(first, '第一局要有結果');
  const second = run();
  for (const id of Object.keys(first.scores)) assert.ok(second.scores[id] >= first.scores[id]);
  const saved = JSON.parse(JSON.stringify(host.serialize()));
  host.dispose();
  host.restore(saved);
  assert.deepEqual(host.viewFor('me').result.scores, second.scores);
  host.dispose();
});
test('自訂角色稱呼：清理、套用、還原預設', () => {
  const before = ROLES.seer.name;
  assert.deepEqual(cleanRoleNames({ seer: '  很長很長的名字喔 ', nobody: 'x', thief: 3 }), { seer: '很長很長的名' });
  setRoleNames({ seer: '看星星的' });
  assert.equal(ROLES.seer.name, '看星星的');
  setRoleNames({});
  assert.equal(ROLES.seer.name, before);
});

test('網站更新時換新版，同一版不會重複重新載入', () => {
  assert.equal(newerVersion('a', 'b', null), 'b');
  assert.equal(newerVersion('a', 'a', null), null);
  assert.equal(newerVersion('a', 'b', 'b'), null);
  assert.equal(newerVersion('', 'b', null), null);
});
