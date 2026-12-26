import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, restoreGame, MODES, suggestedSize } from '../../src/engine/index.js';
import { countVotes, decideWinners } from '../../src/engine/judge.js';
import { readText } from '../../src/engine/speech.js';
import { ROLES, setRoleNames } from '../../src/shared/roles.js';
import { MOONS } from '../../src/shared/moons.js';

const people = (n, isBot = false) => Array.from({ length: n }, (_, i) => ({ id: `x${i}`, name: `玩家${i}`, isBot }));

// 指定每個位子拿到的牌，並推進到想要的階段
function rig(cards, options = {}) {
  const n = cards.length - 3;
  const game = createGame({ players: people(n), mode: 'classic', moon: 'calm', seed: 5, deck: cards, ...options });
  game.start(0);
  const s = JSON.parse(game.serialize());
  Object.keys(s.dealt).forEach((slot, i) => { s.dealt[slot] = cards[i]; s.now[slot] = cards[i]; });
  s.players.forEach((p, i) => { s.role[p.id] = cards[i]; });
  return Object.assign(restoreGame(JSON.stringify(s)), { ids: s.players.map((p) => p.id) });
}

const ends = (game) => game.viewFor(game.ids[0], 0).endsAt;
const next = (game) => { const at = ends(game); game.tick(at); return at; };

// taps：每拍一個物件 { 玩家: 目標 }
function night(game, taps = []) {
  next(game); // deal → open
  for (let beat = 0; beat < 3; beat++) {
    const at = next(game);
    assert.deepEqual(game.viewFor('x0', at).step, { index: beat, total: 3, kind: 'tap' });
    for (const [id, target] of Object.entries(taps[beat] ?? {})) {
      assert.deepEqual(game.act(id, { type: 'pick', targets: [target] }, at), { ok: true }, `${id} ${target}`);
    }
    next(game); // → vision
  }
  return next(game); // → dawn
}

function vote(game, votes) {
  next(game); // → day
  const at = next(game); // → vote
  for (const [id, target] of Object.entries(votes)) game.act(id, { type: 'pick', targets: [target] }, at);
  next(game);
  return game.viewFor('x0', at).result;
}

const FIVE = ['werewolf', 'seer', 'thief', 'trickster', 'insomniac', 'werewolf', 'drunk', 'villager'];

test('換牌依強盜、搗蛋鬼、酒鬼的順序結算', () => {
  const game = rig(['werewolf', 'thief', 'trickster', 'drunk', 'insomniac', 'villager', 'seer', 'hunter']);
  const at = night(game, [{ x1: 'p:x0', x2: 'p:x1', x3: 'c:2' }, { x2: 'p:x4' }]);
  assert.equal(game.viewFor('x1', at).me.role, 'werewolf');
  assert.equal(game.viewFor('x4', at).me.role, 'werewolf', '失眠者看到換過之後的自己');
  assert.equal(game.viewFor('x3', at).me.role, 'drunk', '酒鬼不知道換到什麼');
  const result = vote(game, { x0: 'p:x4', x1: 'p:x4' });
  assert.deepEqual(result.final, { x0: 'thief', x1: 'insomniac', x2: 'trickster', x3: 'hunter', x4: 'werewolf' });
  assert.deepEqual(result.pool, ['villager', 'seer', 'drunk']);
  assert.deepEqual(result.winners, ['village']);
});

test('預言家、獨狼、煉金師、聽鐘人的情報正確', () => {
  const game = rig(['werewolf', 'seer', 'alchemist', 'bellringer', 'thief', 'hunter', 'werewolf', 'villager']);
  const at = night(game, [{ x0: 'c:0', x1: 'c:2', x2: 'p:x0', x4: 'p:x1' }, { x2: 'p:x1' }]);
  const find = (id, kind) => game.viewFor(id, at).reveals.find((r) => r.kind === kind);
  assert.deepEqual(find('x0', 'peek').roles, { 'c:0': 'hunter' });
  assert.deepEqual(find('x1', 'see').roles, { 'c:2': 'villager', 'c:0': 'hunter' });
  assert.equal(find('x2', 'compare').value, 'different');
  assert.equal(find('x3', 'bells').value, 2);
});

test('噤聲的人天亮後一段時間不能說話，之後恢復', () => {
  const game = rig(['hushwolf', 'seer', 'villager', 'villager', 'thief', 'drunk']);
  night(game, [{ x0: 'p:x1' }]);
  const day = next(game);
  assert.equal(game.act('x1', { type: 'say', text: '嗨' }, day).error, 'silenced');
  assert.equal(game.act('x1', { type: 'point', target: 'p:x0' }, day).ok, true, '仍然可以指人');
  assert.equal(game.viewFor('x1', day).comms.canVoice, false);
  const until = game.viewFor('x1', day).players[1].silencedUntil;
  assert.equal(game.act('x1', { type: 'say', text: '嗨' }, until).ok, true);
});

test('狼人、爪牙、守夜人入夜時認得同伴，其他人沒有消息', () => {
  const game = rig(['werewolf', 'hushwolf', 'minion', 'twins', 'twins', 'hunter', 'seer', 'mayor', 'villager']);
  const at = next(game);
  const news = (id) => { const [r] = game.viewFor(id, at).reveals; return [r.kind, r.targets]; };
  assert.deepEqual(news('x0'), ['pack', ['p:x1']]);
  assert.deepEqual(news('x1'), ['pack', ['p:x0']]);
  assert.deepEqual(news('x2'), ['masters', ['p:x0', 'p:x1']]);
  assert.deepEqual(news('x3'), ['partner', ['p:x4']]);
  assert.deepEqual(news('x5'), ['calm', []]);
  assert.equal(game.viewFor('x2', at).players[0].known, 'werewolf');
  assert.equal(game.viewFor('x0', at).players[2].known, null, '狼不知道誰是爪牙');
});

test('疾月的討論時間是平常的三分之二', () => {
  const dayOf = (moon) => { const game = rig(FIVE, { moon }); night(game); const at = next(game); return ends(game) - at; };
  assert.ok(Math.abs(dayOf('swift') / dayOf('calm') - 2 / 3) < 0.02);
});

test('報曉雞和明月公開底牌，鏡月對調兩人', () => {
  const crow = rig(['rooster', 'werewolf', 'villager', 'seer', 'hunter', 'thief']);
  const at = night(crow, [{ x0: 'c:1' }]);
  assert.equal(crow.viewFor('x2', at).pool[1].known, 'hunter');

  for (const moon of ['bright', 'mirror']) {
    const game = rig(FIVE, { moon });
    const t = night(game);
    const view = game.viewFor('x1', t);
    assert.equal(view.pool.filter((c) => c.open).length, moon === 'bright' ? 1 : 0);
    const { swaps } = vote(game, {});
    assert.equal(swaps.filter((w) => w.by === 'moon').length, moon === 'mirror' ? 1 : 0);
  }
});

test('計票：平手、平安票、鎮長、獵人、血月', () => {
  const plain = { a: 'villager', b: 'villager', c: 'villager', d: 'villager' };
  assert.deepEqual(countVotes({ a: 'b', b: 'c', c: 'a' }, plain, 'calm').out, []);
  assert.deepEqual(countVotes({ a: 'b', c: 'b', b: 'a', d: 'a' }, plain, 'calm').out.sort(), ['a', 'b']);
  assert.deepEqual(countVotes({ a: 'b', c: 'b', b: 'peace', d: 'peace' }, plain, 'calm').out, []);
  assert.deepEqual(countVotes({ a: 'b', b: 'c', c: 'd' }, { ...plain, a: 'mayor' }, 'calm').out, ['b']);
  assert.deepEqual(countVotes({ a: 'b', c: 'b', b: 'd' }, { ...plain, b: 'hunter' }, 'calm').out, ['b', 'd']);
  assert.deepEqual(countVotes({ a: 'b', c: 'b', d: 'b', b: 'a', e: 'a' }, plain, 'blood').out, ['b', 'a']);
});

test('勝負判定', () => {
  const won = (finals, out) => decideWinners(finals, out).teams;
  const table = { a: 'werewolf', b: 'villager', c: 'scapegoat', d: 'minion' };
  assert.deepEqual(won(table, ['a']), ['village']);
  assert.deepEqual(won(table, ['b']), ['wolf']);
  assert.deepEqual(won(table, ['d']), ['wolf']);
  assert.deepEqual(won(table, ['c']), ['scapegoat']);
  assert.deepEqual(won(table, ['a', 'c']), ['scapegoat', 'village']);
  assert.deepEqual(won({ a: 'villager', b: 'seer' }, []), ['village']);
  assert.deepEqual(won({ a: 'villager', b: 'seer' }, ['a']), []);
  assert.deepEqual(won({ a: 'villager', b: 'minion' }, ['a']), ['wolf']);
  assert.deepEqual(won({ a: 'villager', b: 'minion' }, ['b']), ['village']);
});

test('同桌遊玩：每一刻所有人的操作份量都相同', () => {
  for (const mode of Object.keys(MODES).filter((id) => !MODES[id].long)) { // 多夜玩法的檢查在 long.test.js
    for (const n of [Math.max(3, MODES[mode].minPlayers), 9, 12]) {
      const game = Object.assign(createGame({ players: people(n), mode, seed: n }), { ids: ['x0'] });
      game.start(0);
      for (let at = 0; ;) {
        const views = people(n).map((p) => game.viewFor(p.id, at));
        if (views[0].phase === 'result') break;
        const shape = (v) => [v.endsAt, v.prompt.min, v.prompt.max, v.prompt.canSkip, v.prompt.done, v.reveals.length,
          v.reveals.filter((r) => r.kind !== 'crow').length];
        for (const v of views) {
          assert.deepEqual(shape(v), shape(views[0]), `${mode} ${n} ${v.phase}`);
          assert.ok(v.prompt.max === 0 || v.prompt.targets.length > 0);
        }
        at = next(game);
      }
    }
  }
});

test('夜晚要等所有人都點完才會提早進下一段', () => {
  const game = rig(FIVE);
  next(game);
  const at = next(game);
  const later = at + 5000;
  for (const id of ['x0', 'x1', 'x2', 'x3']) game.act(id, { type: 'skip' }, at);
  game.tick(later);
  assert.equal(game.viewFor('x0', later).step.kind, 'tap');
  game.act('x4', { type: 'skip' }, later);
  game.tick(later);
  assert.equal(game.viewFor('x0', later).step.kind, 'vision');
});

test('畫面不洩密：對調兩個不相干的人的身分，旁觀者的畫面完全一樣', () => {
  const play = (cards) => {
    const game = rig(cards, { deck: FIVE });
    const seen = [];
    for (let at = 0; game.viewFor('x4', at).phase !== 'result'; at = next(game)) seen.push(game.viewFor('x4', at));
    return seen;
  };
  const other = [...FIVE];
  [other[0], other[1], other[5], other[7]] = [other[1], other[0], other[7], other[5]];
  assert.deepEqual(play(FIVE), play(other));
});

test('悄悄話只有兩個人看得到內容，雙營火聽不到對面', () => {
  const game = Object.assign(createGame({ players: people(8), mode: 'classic', moon: 'twinfires', seed: 3 }), { ids: ['x0'] });
  game.start(0);
  night(game);
  const day = next(game);
  const views = people(8).map((p) => game.viewFor(p.id, day));
  const [mate, third] = views[0].comms.audience;
  const far = views.find((v) => v.players.find((p) => p.id === v.me.id).fire !== views[0].players[0].fire).me.id;
  assert.equal(game.act('x0', { type: 'whisper', to: far, text: '密' }, day).ok, false);
  assert.equal(game.act('x0', { type: 'whisper', to: mate, text: '密語' }, day).ok, true);
  assert.equal(game.act('x0', { type: 'whisper', to: mate, text: '再一次' }, day).error, 'used');
  game.act('x0', { type: 'say', text: '同一堆火' }, day);
  const texts = (id) => game.viewFor(id, day).log.map((e) => e.text);
  assert.deepEqual(texts(mate), ['密語', '同一堆火']);
  assert.deepEqual(texts(third), [undefined, '同一堆火']);
  assert.deepEqual(texts(far), [undefined]);
  assert.ok(!JSON.stringify(game.viewFor(far, day)).includes('hears'));
});

test('壞掉或惡意的動作都會被拒絕，不會讓遊戲當掉', () => {
  const game = rig(FIVE);
  const junk = [null, undefined, 5, {}, { type: '__proto__' }, { type: 'constructor' }, { type: 'pick' }, { type: 'pick', targets: 'p:x1' },
    { type: 'pick', targets: ['p:x0', 'p:x1'] }, { type: 'pick', targets: ['c:9'] }, { type: 'point', target: 'p:x0' },
    { type: 'claim', role: 'constructor' }, { type: 'claim', role: 'seer', targets: [{}] }, { type: 'claim', role: 'seer', result: {} },
    { type: 'say', text: 7 }, { type: 'say', text: '   ' }, { type: 'whisper', to: 'x0', text: 'a' }, { type: 'clip', clipId: 3 }];
  let at = 0;
  while (game.viewFor('x0', at).phase !== 'result') {
    for (const action of junk) assert.equal(game.act('x0', action, at).ok, false, JSON.stringify(action));
    assert.equal(game.act('nobody', { type: 'skip' }, at).ok, false);
    at = next(game);
  }
});

test('存檔後接續，結果和沒中斷時相同', () => {
  const make = () => { const g = createGame({ players: people(6, true), mode: 'eclipse', seed: 11 }); g.start(0); return g; };
  const run = (reload) => {
    let game = make(), at = 0;
    while (game.nextWake() < Infinity) {
      at = game.nextWake();
      game.tick(at);
      if (reload) game = restoreGame(game.serialize());
    }
    return game.viewFor('x0', at).result;
  };
  assert.deepEqual(run(true), run(false));
});

test('各模式、各人數、各月相都能由電腦玩到結束', () => {
  let round = 0;
  for (const mode of Object.values(MODES).filter((m) => !m.long)) {
    for (let n = mode.minPlayers; n <= mode.maxPlayers; n++) {
      const moon = Object.keys(MOONS)[round++ % 6];
      const game = createGame({ players: people(n, true), mode: mode.id, moon, seed: round });
      game.start(0);
      let at = 0;
      while (game.nextWake() < Infinity) { at = game.nextWake(); game.tick(at); }
      const view = game.viewFor('x0', at);
      assert.equal(view.phase, 'result');
      const told = new Set(JSON.parse(game.serialize()).log.filter((e) => e.kind === 'claim').map((e) => e.from));
      assert.equal(told.size, n, `${mode.id} ${n} ${moon}：電腦玩家都會表態`);
      const cards = [...Object.values(view.result.final), ...view.result.pool].sort();
      assert.deepEqual(cards, [...view.deck].sort(), '牌不會變多或變少');
      assert.ok(view.deck.every((r) => ROLES[r]));
    }
  }
});

test('合力抓狼模式：真人拿到村民陣營，電腦裡一定有狼', () => {
  for (let seed = 0; seed < 200; seed++) {
    const players = people(5).map((p, i) => ({ ...p, isBot: i > 1 }));
    const game = createGame({ players, mode: 'vigil', seed });
    game.start(0);
    const { dealt } = JSON.parse(game.serialize());
    for (const id of ['x0', 'x1']) assert.equal(ROLES[dealt[`p:${id}`]].team, 'village');
    assert.ok(['x2', 'x3', 'x4'].some((id) => dealt[`p:${id}`].includes('wolf')));
  }
});

test('離線由電腦接手', () => {
  const game = rig(FIVE);
  next(game);
  const at = next(game);
  game.setBot('x0', true, at);
  game.tick(at + 11000);
  assert.equal(game.viewFor('x0', at + 11000).prompt.done, true);
  assert.equal(game.viewFor('x1', at + 11000).prompt.done, false);
});

test('讀懂真人打的字', () => {
  const list = people(4);
  assert.equal(readText('我是預言家', list, 'x0').claim, 'seer');
  assert.equal(readText('玩家2是狼！', list, 'x0').accuse, 'x2');
  assert.equal(readText('我覺得3號很可疑', list, 'x0').accuse, 'x2');
  assert.equal(readText('玩家2不是狼', list, 'x0').trust, 'x2');
  assert.deepEqual(readText('玩家1你是誰？', list, 'x0').asked, ['x1']);
  for (const text of ['玩家1，你是什麼身分？', '玩家1，你昨晚看到什麼了嗎？', '2號，你是誰？']) {
    const read = readText(text, list, 'x0');
    assert.deepEqual([read.asked, read.topic], [['x1'], 'self'], text);
  }
  assert.equal(readText('玩家1，你覺得是誰？', list, 'x0').topic, 'suspect');
  assert.equal(readText('玩家1，我是村民', list, 'x0').claim, 'villager');
  assert.equal(readText('玩家1，你在說謊！', list, 'x0').accuse, 'x1');
});

test('建議人數', () => {
  assert.equal(suggestedSize(1), 5);
  assert.equal(suggestedSize(9), 9);
  assert.equal(suggestedSize(12, 'vigil'), 12);
});

test('投票結束前可以改，全員投完再等一下才揭曉', () => {
  const game = rig(FIVE);
  night(game);
  next(game);
  const at = next(game);
  for (let i = 0; i < 5; i++) game.act(`x${i}`, { type: 'pick', targets: [i ? 'p:x0' : 'p:x1'] }, at);
  assert.equal(game.act('x1', { type: 'pick', targets: ['p:x2'] }, at + 2000).ok, true);
  game.tick(at + 4000);
  assert.equal(game.viewFor('x0', at + 4000).phase, 'vote');
  game.tick(at + 5000);
  const { result } = game.viewFor('x0', at + 5000);
  assert.equal(result.votes.x1, 'x2');
});

test('白天指人用玩家代號公開，再點一次收回；真人都按準備就提早投票', () => {
  const game = rig(FIVE);
  night(game);
  const at = next(game);
  game.act('x0', { type: 'pick', targets: ['p:x3'] }, at);
  assert.equal(game.viewFor('x1', at).players[0].point, 'x3');
  game.act('x0', { type: 'pick', targets: ['p:x3'] }, at);
  assert.equal(game.viewFor('x1', at).players[0].point, null);
  for (let i = 0; i < 5; i++) game.act(`x${i}`, { type: 'ready' }, at);
  game.tick(at + 10000);
  assert.equal(game.viewFor('x0', at + 10000).phase, 'vote');
});

test('電腦玩家聽得懂房主自訂的稱呼，也用它說話', () => {
  setRoleNames({ twins: '兄弟', insomniac: '夜貓子' });
  try {
    assert.equal(readText('我是兄弟', people(3), 'x0').claim, 'twins');
    const game = rig(FIVE);
    night(game);
    const at = next(game);
    game.act('x4', { type: 'claim', role: 'insomniac' }, at);
    assert.equal(game.viewFor('x0', at).log.at(-1).text, '我是夜貓子。');
  } finally { setRoleNames({}); }
  assert.equal(readText('我是守夜人', people(3), 'x0').claim, 'twins');
});

// 沒有倒數的一局：真人按下一步、點選、準備、投票，直到結果
function playSolo(options) {
  const players = [{ id: 'me', name: '你', isBot: false }, ...people(4, true)];
  const game = createGame({ players, pace: 'wait', ...options });
  let at = 0;
  const seen = [];
  game.start(at);
  for (let guard = 0; guard < 5000; guard++) {
    const view = game.viewFor('me', at);
    seen.push(view);
    if (view.phase === 'result') return { game, seen, view };
    assert.equal(view.endsAt, null);
    const { prompt } = view;
    if (view.next && !view.next.done) assert.equal(game.act('me', { type: 'next' }, at).ok, true);
    else if (view.phase === 'day' && game.nextWake() === Infinity && !view.players[0].ready) game.act('me', { type: 'ready' }, at);
    else if (['night', 'vote'].includes(view.phase) && prompt.max && !prompt.done) game.act('me', { type: 'pick', targets: [prompt.targets[0]] }, at);
    at += 250;
    game.tick(at);
  }
  throw new Error('卡住了');
}

test('自己玩沒有倒數：不動就一直等，照著按就能玩完，電腦白天都會表態', () => {
  for (const mode of ['first', 'eclipse', 'chaos']) {
    for (let seed = 0; seed < 20; seed++) {
      const { game, view } = playSolo({ mode, seed });
      const told = new Set(view.log.filter((e) => e.kind === 'claim').map((e) => e.from));
      assert.equal(told.size, 4);
      assert.equal(game.viewFor('me', 1e9).phase, 'result');
    }
  }
  const idle = createGame({ players: people(3).map((p, i) => ({ ...p, isBot: i > 0 })), pace: 'wait' });
  idle.start(0);
  idle.tick(1e9);
  assert.equal(idle.viewFor('x0', 1e9).phase, 'deal');
  assert.deepEqual(idle.viewFor('x0', 1e9).next, { done: false, waiting: 1 });
});

test('自己玩指定討論時間：只有討論會倒數，電腦的發言分散在整段時間', () => {
  for (const talk of [180, 300]) {
    for (let seed = 0; seed < 8; seed++) {
      const players = people(5).map((p, i) => ({ ...p, isBot: i > 0 }));
      const game = createGame({ players, pace: 'wait', talk, seed });
      game.start(0);
      let at = 0;
      while (game.viewFor('x0', at).phase !== 'day') {
        const v = game.viewFor('x0', at);
        assert.equal(v.endsAt, null);
        game.act('x0', v.next ? { type: 'next' } : { type: 'skip' }, at);
        at += 500;
        game.tick(at);
      }
      const { since, endsAt } = game.viewFor('x0', at);
      assert.equal(endsAt - since, talk * 1000);
      for (let t = at; t < endsAt; t += 1000) game.tick(t);
      const { log, phase } = game.viewFor('x0', endsAt - 1);
      assert.equal(phase, 'day');
      const times = [since, ...log.filter((e) => e.from).map((e) => e.at), endsAt];
      const gaps = times.slice(1).map((t, i) => t - times[i]);
      assert.ok(Math.max(...gaps) < 65e3, `最長安靜 ${Math.max(...gaps) / 1000} 秒`);
      game.tick(endsAt);
      assert.equal(game.viewFor('x0', endsAt).phase, 'vote');
      assert.equal(game.viewFor('x0', endsAt).endsAt, null);
    }
  }
});

test('自己玩：電腦馬上接力表態，玩家說話後兩到四秒內有人回應', () => {
  for (let seed = 0; seed < 20; seed++) {
    const players = people(5).map((p, i) => ({ ...p, isBot: i > 0 }));
    const game = createGame({ players, pace: 'wait', talk: 300, lesson: 'x0', seed });
    game.start(0);
    let at = 0;
    const until = (time) => { for (; at < time; at += 250) game.tick(at); game.tick(at); };
    while (game.viewFor('x0', at).phase !== 'day') {
      game.act('x0', game.viewFor('x0', at).next ? { type: 'next' } : { type: 'skip' }, at);
      until(at + 250);
    }
    const talk = () => game.viewFor('x0', at).log.filter((e) => e.from && e.from !== 'x0');
    const start = at;
    until(start + 2250);
    assert.ok(talk().length >= 1, '兩秒內有人開口');
    until(start + 20e3);
    assert.equal(new Set(talk().filter((e) => e.kind === 'claim').map((e) => e.from)).size, 4);
    const told = at;
    game.act('x0', { type: 'claim', role: 'seer', targets: ['p:x2'], result: 'werewolf' }, at);
    until(told + 5e3);
    const after = talk().filter((e) => e.at > told);
    assert.ok(after.some((e) => e.from === 'x2'), '被指控的人會回應');
    assert.ok(new Set(after.map((e) => e.from)).size >= 2, '其他人也會表態');
    until(told + 10e3);
    const question = at;
    game.act('x0', { type: 'say', text: '玩家3，你是什麼身分？' }, at);
    until(question + 4250);
    assert.ok(talk().some((e) => e.at > question && e.from === 'x3' && e.kind === 'claim'), '被問的人說出身分');
    until(told + 30e3);
    game.act('x0', { type: 'say', text: '大家覺得呢' }, at);
    const asked = at;
    until(asked + 4e3);
    assert.ok(talk().some((e) => e.at > asked), '閒聊也有人回');
  }
});

test('玩家自稱是狼時，電腦不會說相信，沒有皮匠時會投他', () => {
  let out = 0;
  for (let seed = 0; seed < 20; seed++) {
    const players = people(5).map((p, i) => ({ ...p, isBot: i > 0 }));
    const game = createGame({ players, pace: 'wait', talk: 180, lesson: 'x0', seed });
    game.start(0);
    let told = false;
    for (let at = 0; ; at += 500) {
      game.tick(at);
      const v = game.viewFor('x0', at);
      if (v.phase === 'result') { out += v.result.out.includes('x0'); break; }
      if (v.next) game.act('x0', { type: 'next' }, at);
      else if (v.phase === 'day' && !told) { told = true; game.act('x0', { type: 'claim', role: 'werewolf' }, at); }
      else if (v.phase !== 'day') game.act('x0', { type: 'skip' }, at);
      assert.ok(!v.log.some((e) => /我相信玩家0|先當玩家0是好人|玩家0說得很清楚/.test(e.text)));
    }
  }
  assert.ok(out >= 12, `20 局只投出 ${out} 次`);
});

test('第一課：一定是預言家、電腦裡一定有狼、夜晚只有一拍', () => {
  for (let seed = 0; seed < 100; seed++) {
    const { game, seen } = playSolo({ lesson: 'me', mode: 'eclipse', moon: 'bright', seed });
    const { dealt } = JSON.parse(game.serialize());
    assert.equal(seen[0].me.role, 'seer');
    assert.equal(seen[0].moon, 'calm');
    assert.equal(seen[0].lesson, true);
    assert.ok(['x0', 'x1', 'x2', 'x3'].some((id) => dealt[`p:${id}`] === 'werewolf'));
    const steps = seen.filter((v) => v.step);
    assert.ok(steps.every((v) => v.step.total === 1 && v.step.index === 0));
    assert.deepEqual([...new Set(steps.map((v) => v.prompt.ability))], ['look', 'see']);
  }
  const big = createGame({ players: people(8), lesson: 'x3', pace: 'wait' });
  big.start(0);
  assert.equal(big.viewFor('x3', 0).me.role, 'seer');
  assert.ok(!big.viewFor('x3', 0).deck.includes('trickster'));
});

test('新手玩法：只有技能和猜狼，沒有送燈；有搗蛋鬼才有第二拍', () => {
  for (const n of [3, 5, 6, 12]) {
    const game = Object.assign(createGame({ players: people(n), mode: 'first', seed: n }), { ids: ['x0'] });
    game.start(0);
    const used = new Set();
    for (let at = 0; ; at = next(game)) {
      const views = people(n).map((p) => game.viewFor(p.id, at));
      if (views[0].step) assert.equal(views[0].step.total, n >= 6 ? 2 : 1);
      if (views[0].step?.kind === 'tap') views.forEach((v) => used.add(v.prompt.ability));
      assert.ok(views.every((v) => v.players.every((p) => p.lanterns === null)));
      if (views[0].phase === 'result') break;
    }
    for (const kind of ['lantern', 'omen', 'sniff']) assert.ok(!used.has(kind), kind);
  }
});

test('看牌和看結果：真人都按下一步就提早往下，電腦和斷線的人不用等', () => {
  const game = rig(FIVE);
  game.setBot('x4', true, 0);
  for (const id of ['x0', 'x1', 'x2']) assert.equal(game.act(id, { type: 'next' }, 100).ok, true);
  game.tick(100);
  assert.equal(game.viewFor('x0', 100).phase, 'deal');
  assert.deepEqual(game.viewFor('x0', 100).next, { done: true, waiting: 1 });
  assert.deepEqual(game.viewFor('x3', 100).next, { done: false, waiting: 1 });
  game.act('x3', { type: 'next' }, 200);
  game.tick(200);
  assert.equal(game.viewFor('x0', 200).step.kind, 'open');
  const at = next(game);
  assert.equal(game.viewFor('x0', at).next, null);
  assert.equal(game.act('x0', { type: 'next' }, at).ok, false);
  game.act('x1', { type: 'pick', targets: ['p:x3'] }, at);
  const vision = next(game);
  const { prompt } = game.viewFor('x1', vision);
  assert.deepEqual([prompt.ability, prompt.did, prompt.picked], ['look', 'see', ['p:x3']]);
});

test('角色、玩法、月相的名稱互不重複', () => {
  const all = [...Object.values(ROLES), ...Object.values(MODES), ...Object.values(MOONS)].map((x) => x.name);
  assert.equal(new Set(all).size, all.length);
});

test('經典角色的名稱和原版一模一樣', () => {
  const names = { werewolf: '狼人', minion: '爪牙', seer: '預言家', thief: '強盜', trickster: '搗蛋鬼', drunk: '酒鬼',
    insomniac: '失眠者', twins: '守夜人', hunter: '獵人', villager: '村民', scapegoat: '皮匠' };
  for (const [id, name] of Object.entries(names)) assert.equal(ROLES[id].name, name);
});
