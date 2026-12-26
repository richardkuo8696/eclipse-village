// 產生 samples.json：同一局在每個階段的 view 範例，給介面工作對照格式。
// 用法：node src/engine/make-samples.mjs
import { writeFileSync } from 'node:fs';
import { createGame } from './index.js';

const names = ['小光', '阿柴', '小鹿', '麥子', '石頭', '杏仁'];
const players = names.map((name, i) => ({ id: `x${i}`, name, isBot: i > 0 }));
const game = createGame({ players, mode: 'eclipse', moon: 'bright', seed: 21 });
const samples = {};
let now = 0;
game.start(now);
while (game.nextWake() < Infinity) {
  now = game.nextWake();
  let view = game.viewFor('x0', now);
  const { prompt } = view;
  if (prompt?.max === 1 && !prompt.done && !prompt.picked.length) {
    game.act('x0', { type: 'pick', targets: [prompt.targets[0]] }, now);
    if (view.phase === 'day') game.act('x0', view.me.truth, now);
  }
  game.tick(now);
  view = game.viewFor('x0', now);
  samples[view.step ? `night-${view.step.kind}-${view.step.index + 1}` : view.phase] = view;
}
writeFileSync(new URL('./samples.json', import.meta.url), `${JSON.stringify(samples, null, 1)}\n`);
