// 用真的引擎跑完每種玩法，確認每一步都有完整的說明，而且公開文字不洩漏身分。
import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, MODES } from '../../src/engine/index.js';
import { ROLES } from '../../src/shared/roles.js';
import { stepFor, trackPick } from '../../src/guide/steps.js';

const NAMES = ['我', '阿柴', '小鹿', '麥子', '石頭', '杏仁', '豆豆'];

for (const mode of Object.keys(MODES)) {
  test(`${mode} 每一步都說得清楚`, () => {
    for (let seed = 1; seed <= 25; seed++) {
      const game = createGame({ players: NAMES.map((name, i) => ({ id: `u${i}`, name, isBot: i > 0 })), mode, seed });
      let now = 0;
      let last = null;
      game.start(now);
      for (let i = 0; i < 1000; i++) {
        const v = game.viewFor('u0', now);
        if (v.phase === 'result') break;
        last = trackPick(v, last);
        const s = stepFor(v, { last });
        const texts = [s.title, ...s.lines, ...(s.secret ? [s.secret.title, ...s.secret.lines] : [])];
        for (const t of texts) assert.ok(typeof t === 'string' && t && !/undefined|null|NaN/.test(t), `${s.key}：${t}`);
        const tapping = v.phase === 'night' && v.step.kind === 'tap' && !v.prompt.done;
        if (tapping) assert.ok(s.secret, `${v.prompt.ability} 沒有說明`);
        if (['deal', 'night', 'day'].includes(v.phase)) {
          const open = [s.title, ...s.lines].join();
          for (const { name } of Object.values(ROLES)) if (name !== '狼人') assert.ok(!open.includes(name), `公開文字出現角色：${open}`);
        }
        if (tapping) game.act('u0', { type: 'pick', targets: [v.prompt.targets[(seed + i) % v.prompt.targets.length]] }, now);
        now += 1000;
        game.tick(now);
      }
      assert.equal(game.viewFor('u0', now).phase, 'result');
    }
  });
}
