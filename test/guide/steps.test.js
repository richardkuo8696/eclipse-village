// 用真的引擎跑完每種玩法，確認每一步都有完整的說明，而且公開文字不洩漏身分。
import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, MODES } from '../../src/engine/index.js';
import { ROLES } from '../../src/shared/roles.js';
import { stepFor } from '../../src/guide/steps.js';

const NAMES = ['我', '阿柴', '小鹿', '麥子', '石頭', '杏仁', '豆豆'];

for (const mode of Object.keys(MODES)) {
  test(`${mode} 每一步都說得清楚`, () => {
    for (let seed = 1; seed <= 6; seed++) {
      const game = createGame({ players: NAMES.map((name, i) => ({ id: `u${i}`, name, isBot: i > 0 })), mode, seed });
      let now = 0;
      game.start(now);
      for (let i = 0; i < 6000; i++) {
        const v = game.viewFor('u0', now);
        if (v.phase === 'result') break;
        const s = stepFor(v);
        const texts = [s.title, ...s.lines, ...(s.secret ? [s.secret.title || s.secret.lines[0], ...s.secret.lines] : []), ...(s.say ? [s.say.text] : [])];
        for (const t of texts) assert.ok(typeof t === 'string' && t && !/undefined|null|NaN/.test(t), `${s.key}：${t}`);
        const tapping = v.phase === 'night' && v.step.kind === 'tap' && !v.prompt.done && v.prompt.max > 0;
        if (tapping) assert.ok(s.secret, `${v.prompt.ability} 沒有說明`);
        if (['deal', 'night', 'day'].includes(v.phase)) {
          const open = [s.title, ...s.lines].join();
          for (const { name } of Object.values(ROLES)) if (name !== '狼人') assert.ok(!open.includes(name), `公開文字出現角色：${open}`);
        }
        if (s.say) {
          assert.ok(!/狼人。$|^我是狼人/.test(s.say.text) || !s.say.bluff, `幫狼人說溜嘴：${s.say.text}`);
          assert.equal(game.act('u0', s.say.action, now).ok, true);
          assert.equal(stepFor(game.viewFor('u0', now)).say, null);
        }
        if (tapping) game.act('u0', { type: 'pick', targets: [v.prompt.targets[(seed + i) % v.prompt.targets.length]] }, now);
        now += 1000;
        game.tick(now);
      }
      assert.equal(game.viewFor('u0', now).phase, 'result');
    }
  });
}

test('第一課：一拍、看得到結果、沒有倒數', () => {
  const game = createGame({ players: NAMES.slice(0, 5).map((name, i) => ({ id: `u${i}`, name, isBot: i > 0 })), seed: 3, pace: 'wait', lesson: 'u0' });
  const step = () => stepFor(game.viewFor('u0', 0), { solo: true });
  game.start(0);
  assert.equal(step().secret.title, `你是${ROLES.seer.name}`);
  assert.equal(game.viewFor('u0', 1e7).endsAt, null);
  game.act('u0', { type: 'next' }, 0); game.tick(300);
  assert.equal(step().title, '天黑了');
  game.act('u0', { type: 'next' }, 300); game.tick(600);
  assert.equal(step().title, '點一個光圈');
  game.act('u0', { type: 'pick', targets: ['p:u1'] }, 600);
  for (let t = 700; t < 60000 && game.viewFor('u0', t).step?.kind === 'tap'; t += 250) game.tick(t);
  assert.match(step().secret.title, /^阿柴是/);
});

test('狼人殺：每個人在每個時段都有說明，場上的人看到的公開文字相同', () => {
  const seen = new Set();
  for (const n of [6, 8, 10, 12]) for (let seed = 1; seed <= 6; seed++) {
    const players = Array.from({ length: n }, (_, i) => ({ id: `u${i}`, name: `甲乙丙丁戊己庚辛壬癸子丑`[i], isBot: true }));
    const game = createGame({ players, mode: 'long', seed });
    game.start(0);
    let last = '';
    for (let now = 0; now < 6e6; now += 1000) {
      game.tick(now);
      const views = players.map((p) => game.viewFor(p.id, now));
      const { phase, step, long } = views[0];
      if (phase === 'result') { last = phase; break; }
      const at = `${long.round}:${phase}:${step?.index}:${step?.kind}`;
      if (at === last) continue;
      last = at;
      const open = new Set();
      for (const v of views) {
        const s = stepFor(v);
        const texts = [s.title, ...s.lines, ...(s.secret ? [s.secret.title || s.secret.lines[0], ...s.secret.lines] : [])];
        for (const t of texts) assert.ok(typeof t === 'string' && t && !/undefined|null|NaN|月石/.test(t), `${s.key}：${t}`);
        if (s.mode === 'card') assert.ok(s.secret && s.button, `${s.key} 的卡片少了內容`);
        if (!v.me.out && !v.prompt?.done && !s.say && step?.kind !== 'shot') open.add([s.title, ...s.lines].join());
        if (s.say) assert.ok(v.me.team === 'village' || !/是狼人/.test(s.say.text), `幫狼人說溜嘴：${s.say.text}`);
        seen.add(v.prompt?.ability);
        if (phase !== 'deal') for (const r of v.reveals) seen.add(r.kind);
        seen.add(`${phase}:${step?.kind ?? ''}`);
      }
      assert.ok(open.size <= 1, `${at} 公開文字不同：${[...open].join(' / ')}`);
    }
    assert.equal(last, 'result');
  }
  for (const id of ['see', 'suspect', 'sniff', 'omen', 'bite', 'guard', 'potion', 'shoot', 'victim', 'pack', 'verdict:', 'dawn:shot', 'dawn:after', 'verdict:shot', 'verdict:after']) assert.ok(seen.has(id), `沒有測到 ${id}`);
});

test('狼人殺：女巫的每一種情況都說清楚點誰會怎樣', () => {
  const view = (prompt) => ({
    phase: 'night', step: { index: 1, total: 2, kind: 'tap' }, deck: [], reveals: [], log: [], long: { round: 2, news: [] },
    me: { id: 'w', role: 'witch', team: 'village', out: null }, players: [{ id: 'w', name: '我', out: null }, { id: 'a', name: '阿柴', out: null }],
    prompt: { ability: 'potion', max: 1, done: false, ...prompt },
  });
  const said = (prompt) => { const { secret } = stepFor(view(prompt)); return `${secret.title} ${secret.lines[0]}`; };
  assert.match(said({ victim: 'p:a', heal: true, poison: true }), /點阿柴是救他，點別人是毒.*跳過/);
  assert.match(said({ victim: 'p:a', heal: true, poison: false }), /點阿柴就能救他.*跳過/);
  assert.match(said({ victim: null, heal: false, poison: true }), /點誰就是毒誰.*不能反悔.*跳過/);
  assert.match(said({ victim: 'p:w', heal: false, poison: true }), /點誰就是毒誰.*不能救自己.*跳過/);
});
