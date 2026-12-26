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

// 多夜玩法：電腦自己玩一局，每種時段各留一個 view，優先留有事情發生的那一次
const long = {};
const table = createGame({ players: names.concat('阿燈', '鈴鐺', '栗子', '霧霧').map((name, i) => ({ id: `x${i}`, name, isBot: true })), mode: 'long', seed: 12 });
table.start(0);
for (let at = 0; at < Infinity; at = table.nextWake()) {
  table.tick(at);
  for (const { id } of table.viewFor('x0', at).players) {
    const view = table.viewFor(id, at);
    const { step, phase, me } = view;
    const key = [me.out && phase !== 'result' ? 'out' : '', phase, step?.kind, step?.kind === 'tap' || phase === 'dawn' || phase === 'verdict' ? view.prompt.ability : step?.kind === 'vision' ? view.reveals.at(-1).kind : ''].filter(Boolean).join('-');
    long[key] ??= view;
  }
}
writeFileSync(new URL('./samples-long.json', import.meta.url), `${JSON.stringify(long)}\n`);
