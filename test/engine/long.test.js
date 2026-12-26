import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, restoreGame, MODES } from '../../src/engine/index.js';

const people = (n, isBot = false) => Array.from({ length: n }, (_, i) => ({ id: `x${i}`, name: `玩家${i}`, isBot }));
const NINE = ['werewolf', 'werewolf', 'werewolf', 'seer', 'witch', 'hunter', 'guard', 'villager', 'villager'];

// 指定每個位子的角色
function rig(cards = NINE, options = {}) {
  const game = createGame({ players: people(cards.length), mode: 'long', seed: 3, deck: cards, ...options });
  game.start(0);
  const s = JSON.parse(game.serialize());
  s.players.forEach((p, i) => { s.role[p.id] = cards[i]; });
  const table = Object.assign(restoreGame(JSON.stringify(s)), { ids: s.players.map((p) => p.id), at: 0 });
  table.next = () => { table.at = table.viewFor('x0', table.at).endsAt; table.tick(table.at); return table.view(); };
  table.view = (id = 'x0') => table.viewFor(id, table.at);
  table.picks = (picks) => { for (const [id, t] of Object.entries(picks)) assert.deepEqual(table.act(id, { type: 'pick', targets: [t] }, table.at), { ok: true }, `${id} → ${t}`); };
  table.until = (phase, kind) => {
    for (let i = 0; i < 20; i++) { const v = table.next(); if (v.phase === phase && (!kind || v.step?.kind === kind)) return v; }
    throw new Error(`到不了 ${phase}`);
  };
  return table;
}
const secondNight = (game) => { game.until('verdict'); return game.until('night', 'tap'); };

test('多夜：第一晚沒有人出局，第二晚開始咬人', () => {
  const game = rig();
  const dawn = game.until('dawn');
  assert.deepEqual(dawn.long.news, []);
  secondNight(game);
  game.picks({ x0: 'p:x7', x1: 'p:x7', x2: 'p:x8' });
  const after = game.until('dawn');
  assert.deepEqual(after.long.news, ['x7'], '最多狼人選的被咬');
  assert.equal(after.players[7].known, 'villager', '出局就翻牌');
  assert.equal(after.long.left, 8);
});

test('多夜：守衛守住、女巫救人都不會出局，守衛不能連守同一人', () => {
  const game = rig();
  secondNight(game);
  game.picks({ x0: 'p:x7', x1: 'p:x7', x2: 'p:x7', x6: 'p:x7' });
  assert.deepEqual(game.until('dawn').long.news, []);
  secondNight(game);
  assert.ok(!game.view('x6').prompt.targets.includes('p:x7'));
  game.picks({ x0: 'p:x8', x1: 'p:x8', x2: 'p:x8' });
  game.next();
  assert.deepEqual(game.view('x4').reveals.at(-1).targets, ['p:x8'], '女巫知道誰被咬');
  assert.equal(game.view('x7').reveals.at(-1).kind, 'calm');
  game.next();
  const { prompt } = game.view('x4');
  assert.equal(prompt.ability, 'potion');
  assert.equal(prompt.victim, 'p:x8');
  game.picks({ x4: 'p:x8' });
  assert.deepEqual(game.until('dawn').long.news, []);
  assert.deepEqual(game.view('x4').long.potions, { heal: false, poison: true });
  assert.equal(game.view('x3').long.potions, null);
});

test('多夜：毒藥會讓人出局，被毒的獵人不能開槍，畫面不說是中毒', () => {
  const game = rig();
  secondNight(game);
  game.picks({ x0: 'p:x7', x1: 'p:x7', x2: 'p:x7' });
  game.next(); game.next();
  game.picks({ x4: 'p:x5' });
  const dawn = game.until('dawn');
  assert.deepEqual([...dawn.long.news].sort(), ['x5', 'x7']);
  assert.deepEqual(dawn.players[5].out, { round: 2, by: 'night', role: 'hunter' });
  assert.equal(game.next().phase, 'day');
});

test('多夜：獵人被投出去可以帶走一個人', () => {
  const game = rig();
  game.until('vote');
  game.picks({ x0: 'p:x5', x1: 'p:x5', x2: 'p:x5', x3: 'peace' });
  const verdict = game.next();
  assert.deepEqual(verdict.long.news, ['x5']);
  assert.equal(verdict.long.vote.tally.x5, 3);
  assert.ok(game.view('x5').comms.audience.length === 8, '剛出局的人能說最後幾句話');
  assert.equal(game.next().step.kind, 'shot');
  assert.equal(game.view('x5').prompt.ability, 'shoot');
  assert.equal(game.view('x1').prompt.ability, 'look');
  const hidden = game.view('x5').players.filter((p) => !p.out && p.id !== 'x5');
  assert.ok(hidden.every((p) => p.known === null), '開槍前看不到別人的身分');
  game.picks({ x5: 'p:x0' });
  game.tick(game.at);
  assert.ok(game.view('x5').players.every((p) => p.known), '開槍後才看得到');
  assert.deepEqual(game.view().step, { kind: 'after' });
  assert.deepEqual(game.view().long.news, ['x0']);
});

test('多夜：獵人開槍前，看不到其他出局的人說的話', () => {
  const game = rig();
  game.until('vote');
  game.picks({ x0: 'p:x7', x1: 'p:x7', x3: 'p:x7' });
  game.until('day');
  game.next();
  game.picks({ x0: 'p:x5', x1: 'p:x5', x2: 'p:x5', x3: 'peace' });
  game.next(); game.next();
  assert.equal(game.view('x5').prompt.ability, 'shoot');
  assert.deepEqual(game.act('x7', { type: 'say', text: '玩家0是狼人' }, game.at), { ok: true });
  assert.ok(!game.view('x5').log.some((e) => e.from === 'x7'));
});

test('多夜：同票或不投的人一樣多，沒有人出局', () => {
  const game = rig();
  game.until('vote');
  game.picks({ x0: 'p:x5', x1: 'p:x5', x2: 'peace', x3: 'peace' });
  assert.deepEqual(game.next().long.news, []);
});

test('多夜：狼人全出局村民贏，狼人追上人數狼人贏', () => {
  const village = rig(['werewolf', 'seer', 'villager', 'villager', 'villager', 'villager']);
  village.until('vote');
  village.picks({ x1: 'p:x0', x2: 'p:x0' });
  village.next();
  const won = village.next();
  assert.deepEqual(won.result.winners, ['village']);
  assert.equal(won.result.winnerIds.length, 5);

  const wolf = rig(['werewolf', 'werewolf', 'seer', 'villager', 'villager', 'villager']);
  wolf.until('vote');
  wolf.picks({ x0: 'p:x2', x1: 'p:x2' });
  wolf.until('night', 'tap');
  wolf.picks({ x0: 'p:x3', x1: 'p:x3' });
  wolf.until('dawn');
  assert.deepEqual(wolf.next().result.winners, ['wolf']);
});

test('多夜：場上每個人每一拍都有一樣的事做，結束時間和身分無關', () => {
  const game = rig();
  game.until('night', 'tap');
  for (let i = 0; i < 6; i++) {
    const v = game.view();
    const living = game.ids.filter((id) => !game.view(id).me.out);
    if (v.phase === 'night' && v.step.kind === 'tap') {
      for (const id of living) {
        const { prompt } = game.view(id);
        assert.deepEqual([prompt.min, prompt.max, prompt.canSkip], [1, 1, true], id);
        assert.ok(prompt.targets.length > 0, id);
      }
    }
    game.next();
    const before = Object.fromEntries(living.map((id) => [id, game.view(id).reveals.length]));
    assert.equal(new Set(Object.values(before)).size, 1, '每個人收到的揭示一樣多');
  }
});

test('多夜：別人的畫面看不到夜晚的秘密，出局的人才看得到所有身分', () => {
  const game = rig();
  secondNight(game);
  game.picks({ x0: 'p:x7', x1: 'p:x7', x2: 'p:x7', x3: 'p:x0' });
  assert.deepEqual(game.view('x1').prompt.mates, { x0: 'p:x7', x2: 'p:x7' });
  assert.equal(game.view('x8').prompt.mates, undefined);
  game.until('dawn');
  const plain = game.view('x8');
  assert.deepEqual(plain.players.filter((p) => p.known).map((p) => p.id), ['x7']);
  assert.equal(game.view('x3').players[0].side, 'wolf');
  assert.equal(plain.players[0].side, null);
  assert.ok(game.view('x7').players.every((p) => p.known), '出局的人看得到全部');
  game.until('day');
  assert.deepEqual(game.act('x7', { type: 'say', text: '玩家0是狼人' }, game.at), { ok: true });
  assert.ok(!game.view('x8').log.some((e) => e.from === 'x7'), '出局的人說話，場上的人看不到');
  assert.equal(game.view('x7').comms.canVoice, false);
  assert.equal(game.act('x7', { type: 'claim', role: 'villager' }, game.at).ok, false);
  assert.equal(game.act('x7', { type: 'clip', clipId: 'a', ms: 900 }, game.at).ok, false, '出局的人不能錄音');
});

test('多夜：自己玩出局後可以直接看結局', () => {
  for (let seed = 1; seed < 40; seed++) {
    const players = people(8, true); players[0].isBot = false;
    const game = createGame({ players, mode: 'long', seed, pace: 'wait', talk: 180 });
    let now = 0;
    game.start(0);
    for (let i = 0; i < 4000; i++) {
      now += 500;
      const v = game.viewFor('x0', now);
      if (v.long.canRush) {
        assert.deepEqual(game.act('x0', { type: 'rush' }, now), { ok: true });
        game.tick(now + 60000);
        assert.equal(game.viewFor('x0', now + 60000).phase, 'result');
        return;
      }
      if (v.phase === 'result') break;
      if (v.next && !v.next.done) game.act('x0', { type: 'next' }, now);
      else if (v.phase === 'day') { if (!v.players[0].ready) game.act('x0', { type: 'ready' }, now); }
      else if (v.prompt?.max && !v.prompt.done) game.act('x0', { type: 'skip' }, now);
      game.tick(now);
    }
  }
  assert.fail('40 局都沒有出局過');
});

// 真人亂按、電腦照常玩，任何人數和節奏都要能玩到結束
test('多夜：隨機操作都能分出勝負，存檔可以接續', () => {
  let roll = 7;
  const rnd = (n) => { roll = (roll * 48271) % 2147483647; return roll % n; };
  for (let n = MODES.long.minPlayers; n <= 12; n++) {
    for (const pace of ['timed', 'wait']) {
      const players = people(n, true).map((p, i) => ({ ...p, isBot: i >= 1 + rnd(n) }));
      let game = createGame({ players, mode: 'long', seed: n * 31, pace });
      let now = 0;
      game.start(0);
      for (let i = 0; ; i++) {
        assert.ok(i < 60000, `${n} 人 ${pace} 沒有結束`);
        now += 500;
        for (const { id, isBot } of players) {
          if (isBot) continue;
          const v = game.viewFor(id, now);
          if (!v || v.phase === 'result' || rnd(3)) continue;
          if (v.next) game.act(id, { type: 'next' }, now);
          else if (v.phase === 'day') game.act(id, rnd(2) && !v.players.find((p) => p.id === id).ready ? { type: 'ready' } : { type: 'say', text: `玩家${rnd(n)}是狼人` }, now);
          else if (v.prompt?.max && !v.prompt.done) game.act(id, v.prompt.targets.length && rnd(6) ? { type: 'pick', targets: [v.prompt.targets[rnd(v.prompt.targets.length)]] } : { type: 'skip' }, now);
        }
        game.tick(now);
        if (i % 97 === 0) game = restoreGame(game.serialize());
        if (game.viewFor('x0', now).phase === 'result') break;
      }
      const { result } = game.viewFor('x0', now);
      assert.equal(result.winners.length, 1);
    }
  }
});
