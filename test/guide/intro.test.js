import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { INTROS, introSeconds, stateAt } from '../../src/guide/intro.js';
import { ROLES } from '../../src/shared/roles.js';
import { MODES } from '../../src/engine/modes.js';
import { KILL } from '../../src/shared/reveal.js';

for (const [mode, film] of Object.entries(INTROS)) {
  test(`${mode}：劇本裡的人、身分、旁白都存在，拍子照順序而且在那一段之內`, () => {
    for (const shot of film.shots) {
      assert.ok(existsSync(`docs/assets/audio/say-intro-${shot.voice}.mp3`), shot.voice);
      assert.deepEqual(shot.beats.map(([at]) => at), shot.beats.map(([at]) => at).sort((a, b) => a - b));
      for (const [at, patch] of shot.beats) {
        assert.ok(at < shot.sec, `${shot.voice} ${at}`);
        if (patch.kill) assert.ok(at + KILL.end <= shot.sec, `${shot.voice} 的出局沒演完`);
        const ids = [...Object.keys(patch.faces ?? {}), ...Object.keys(patch.says ?? {}), ...(patch.out ?? []), ...(patch.raise ?? []), ...(patch.fx ?? []), ...(patch.kill ? [patch.kill[0]] : []), ...(patch.ring ? [patch.ring] : [])];
        for (const id of ids) assert.ok(film.cast.includes(id), id);
        for (const role of Object.values(patch.faces ?? {})) assert.ok(role === 'back' || ROLES[role], role);
      }
    }
    assert.ok(introSeconds(mode) <= 60, '一分鐘內看完');
  });
}

test('出局的人不會再投票、說話或被點', () => {
  for (const [mode, film] of Object.entries(INTROS)) film.shots.forEach((shot, i) => shot.beats.forEach(([at]) => {
    const s = stateAt(mode, i, at);
    const gone = new Set(s.out);
    for (const id of [...s.raise, ...Object.keys(s.visits), ...Object.keys(s.says), s.ring]) assert.ok(!gone.has(id), `${mode} ${shot.voice} ${id}`);
  }));
});

test('狼人殺的人數在玩法範圍內，狼人全部出局後才說村民贏', () => {
  const n = INTROS.long.cast.length;
  assert.ok(n >= MODES.long.minPlayers && n <= MODES.long.maxPlayers);
  const last = stateAt('long', INTROS.long.shots.length - 1);
  assert.ok(['stone', 'lamp'].every((id) => last.out.includes(id)));
  // 結束前活著的狼人一直比其他人少，不會早就輸了
  INTROS.long.shots.forEach((_, i) => {
    const out = stateAt('long', i).out;
    const wolves = ['stone', 'lamp'].filter((id) => !out.includes(id)).length;
    assert.ok(wolves < n - out.length - wolves);
  });
});
