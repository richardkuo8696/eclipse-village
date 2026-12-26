// 好幾個夜晚的玩法。每晚狼人咬一個人，白天投票讓一個人出局，直到分出勝負。
//
// 和一夜玩法共用同一套介面（start、act、tick、viewFor…）和動作格式，不同的地方：
// - 每人一張牌，不會被換走，沒有月石。
// - 第一晚是平安夜：預言家可以查人，狼人只認同伴，不會有人出局。
// - 出局的人翻牌公開身分。之後看得到所有人的身分，可以猜誰會出局、和其他出局的人打字。
// - 狼人全部出局，村民贏；狼人的人數追上其他人，狼人贏。
//
// 夜晚每個活著的人點的次數相同，旁人看不出誰有技能：
//   第一拍：狼人咬人、預言家查人、守衛守人，其他人猜誰是狼
//   第二拍：女巫用藥，其他人猜誰會被投出去。女巫出局後就沒有這一拍（她出局是公開的）
import { ROLES } from '../shared/roles.js';
import { isWolf, teamOf } from './abilities.js';
import { PEACE } from './judge.js';
import { cleanClaim, cleanText, logFor, system, write } from './log.js';
import { voteEntries } from './longBelief.js';
import { planLongBots, runLongBots, longBotsHeard } from './longBots.js';
import { deckFor, longTimes, MODES } from './modes.js';
import { makeRng } from './rng.js';
import { claimText, nameOf } from './speech.js';

const VERSION = 1;
const WIN_POINTS = { village: 2, wolf: 3 };
const FAST_DAY = 20 * 1000; // 沒有真人在場上時，討論縮短成這麼長
const OUT_SHOW = 4 * 1000; // 每有一個人出局，多留給畫面演出的時間
const RUSH = 1200; // 出局的人按「看結局」後，每一段的長度
const no = (error) => ({ ok: false, error });
const yes = { ok: true };
const slot = (id) => `p:${id}`;
const idOf = (target) => target.slice(2);
const find = (s, id) => s.players.find((p) => p.id === id);
const each = (s, make) => Object.fromEntries(s.players.map((p) => [p.id, make(p)]));

export function createLong({ players, mode, seed, deck, scores = {}, pace, talk }) {
  const n = players.length;
  const { minPlayers, maxPlayers } = MODES[mode];
  if (n < minPlayers || n > maxPlayers) throw new Error(`需要 ${minPlayers} 到 ${maxPlayers} 人`);
  const list = deck ? [...deck] : deckFor(mode, n);
  const wolves = list.filter(isWolf).length;
  if (list.length !== n) throw new Error(`需要 ${n} 張角色`);
  if (list.some((id) => !Object.hasOwn(ROLES, id))) throw new Error('有不認識的角色');
  if (!wolves || wolves * 2 >= n) throw new Error('狼人至少一隻，而且要比其他人少');
  return wrap({
    v: VERSION, long: true, rng: seed >>> 0, mode, moon: 'calm', deck: list, scores: { ...scores }, phase: 'lobby', pace, talk,
    players: players.map(({ id, name, isBot }) => ({ id, name, isBot: !!isBot })),
  });
}

export const restoreLong = (s) => wrap(s);

function wrap(s) {
  const rng = makeRng(s);
  const game = {
    start(now) { deal(s, rng, now); },
    act(id, action, now) {
      game.tick(now);
      return act(s, rng, id, action, now);
    },
    tick(now) {
      let changed = false;
      for (let guard = 0; guard < 2000; guard++) {
        const due = runLongBots(s, rng, now, (id, action, at) => act(s, rng, id, action, at), viewFor);
        const moved = advance(s, rng, now);
        if (!due && !moved) break;
        changed = true;
      }
      return changed;
    },
    viewFor: (id, now) => viewFor(s, id, now),
    setBot(id, isBot, now) {
      const p = find(s, id);
      if (!p || p.isBot === !!isBot) return;
      p.isBot = !!isBot;
      if (s.phase !== 'lobby') planLongBots(s, rng, now, [id]);
    },
    nextWake() { return Math.min(s.endsAt ?? Infinity, ...Object.values(s.bots ?? {}).flatMap((b) => b.plan.map((p) => p.at))); },
    serialize: () => JSON.stringify(s),
  };
  return game;
}

const isOut = (s, id) => id in s.out;
const alive = (s) => s.players.filter((p) => !isOut(s, p.id));
const aliveSlots = (s, except) => alive(s).filter((p) => p.id !== except).map((p) => slot(p.id));
const holder = (s, role) => s.players.find((p) => s.role[p.id] === role)?.id;
const wolvesOf = (s) => s.players.filter((p) => isWolf(s.role[p.id])).map((p) => p.id);
// 要等誰：場上的真人；真人都出局時，等觀戰的真人
function waitFor(s) {
  const humans = s.players.filter((p) => !p.isBot);
  const playing = humans.filter((p) => !isOut(s, p.id));
  return playing.length ? playing : humans;
}
const nobodyPlaying = (s) => alive(s).every((p) => p.isBot);

// ---- 階段推進 ----

function enter(s, rng, phase, now, length, step = null) {
  s.phase = phase;
  s.step = step;
  s.since = now;
  let time = length;
  if (['dawn', 'verdict'].includes(phase) && step?.kind !== 'shot') time += s.news.length * OUT_SHOW;
  if (phase === 'day' && nobodyPlaying(s)) time = Math.min(time, FAST_DAY);
  if (s.rush && length !== null) time = RUSH;
  const open = s.pace === 'wait' && !s.rush && !(phase === 'day' && (s.talk || nobodyPlaying(s)));
  s.endsAt = time === null || open ? null : now + time;
  s.done = {};
  // 出局又沒有猜的人沒有結果可看，不用等他
  if (step?.kind === 'vision') for (const id of Object.keys(s.out)) if (!s.taps[id][step.index]) s.done[id] = true;
  planLongBots(s, rng, now);
}

function deal(s, rng, now) {
  const cards = rng.shuffle(s.deck);
  Object.assign(s, {
    role: Object.fromEntries(s.players.map((p, i) => [p.id, cards[i]])),
    round: 1, out: {}, news: [], rush: false,
    times: longTimes(s.players.length, s.pace, s.talk),
    taps: each(s, () => []), reveals: each(s, () => []), sides: each(s, () => ({})), hunches: each(s, () => []),
    potions: { heal: true, poison: true }, lastGuard: null, victim: null, healed: false, poisoned: null, guarded: null,
    votes: {}, point: {}, ready: {}, told: {}, whispered: {}, lastVote: null, history: [], log: [], nextLog: 1, result: null,
  });
  enter(s, rng, 'deal', now, s.times.deal);
}

const isLook = (s) => s.phase === 'deal' || (['dawn', 'verdict'].includes(s.phase) && s.step?.kind !== 'shot')
  || (s.phase === 'night' && s.step.kind !== 'tap');

function finished(s, now) {
  if (s.endsAt !== null && now >= s.endsAt) return true;
  if (s.rush) return false;
  const waiting = waitFor(s);
  if (isLook(s)) return waiting.length ? waiting.every((p) => p.id in s.done) : s.endsAt === null;
  if (s.step?.kind === 'shot') return s.step.by in s.done;
  const all = alive(s).every((p) => p.id in s.done);
  if (s.phase === 'night') return all && now >= s.since + s.times.tapMin;
  if (s.phase === 'vote') return all && now >= s.touched + s.times.voteSettle;
  if (s.phase === 'day') return waiting.length > 0 && waiting.every((p) => s.ready[p.id]) && now >= s.since + s.times.dayMin;
  return false;
}

function advance(s, rng, now) {
  if (s.phase === 'lobby' || s.phase === 'result' || !finished(s, now)) return false;
  const at = Math.min(now, s.endsAt ?? now);
  const { step, times: t } = s;
  const total = beatsOf(s);
  switch (s.phase) {
    case 'deal':
      openNight(s);
      enter(s, rng, 'night', at, t.open, { index: 0, total, kind: 'open' });
      break;
    case 'night':
      if (step.kind === 'open') enter(s, rng, 'night', at, t.tap, { index: 0, total, kind: 'tap' });
      else if (step.kind === 'tap') {
        closeTap(s, rng, step.index);
        enter(s, rng, 'night', at, t.vision, { ...step, kind: 'vision' });
      } else if (step.index + 1 < step.total) enter(s, rng, 'night', at, t.tap, { ...step, index: step.index + 1, kind: 'tap' });
      else { openDawn(s, at); enter(s, rng, 'dawn', at, t.dawn); }
      break;
    case 'dawn':
    case 'verdict':
      if (step?.kind === 'shot') {
        fire(s, at);
        enter(s, rng, s.phase, at, t[s.phase], { kind: 'after' });
      } else if (s.shooter) enter(s, rng, s.phase, at, t.shot, { kind: 'shot', by: s.shooter });
      else if (winnerOf(s)) { finish(s); enter(s, rng, 'result', at, null); }
      else if (s.phase === 'dawn') { openDay(s); enter(s, rng, 'day', at, s.times.day); }
      else {
        s.round++;
        openNight(s);
        enter(s, rng, 'night', at, t.tap, { index: 0, total: beatsOf(s), kind: 'tap' });
      }
      break;
    case 'day':
      s.votes = {};
      enter(s, rng, 'vote', at, t.vote);
      break;
    case 'vote':
      judge(s, at);
      enter(s, rng, 'verdict', at, t.verdict);
      break;
    default: throw new Error(`未知階段：${s.phase}`);
  }
  return true;
}

// ---- 夜晚 ----

function beatsOf(s) {
  const witch = holder(s, 'witch');
  return s.round > 1 && witch && !isOut(s, witch) ? 2 : 1;
}

const reveal = (s, id, entry) => s.reveals[id].push({ round: s.round, step: s.step?.kind === 'tap' ? s.step.index + 1 : 0, targets: [], ...entry });

function openNight(s) {
  s.news = [];
  Object.assign(s, { victim: null, healed: false, poisoned: null, guarded: null, shooter: null });
  s.taps = each(s, () => []);
  if (s.round > 1) return;
  const wolves = wolvesOf(s);
  for (const { id } of s.players) {
    if (!isWolf(s.role[id])) { reveal(s, id, { kind: 'calm' }); continue; }
    const mates = wolves.filter((w) => w !== id);
    reveal(s, id, { kind: 'pack', targets: mates.map(slot), roles: Object.fromEntries(mates.map((w) => [slot(w), s.role[w]])) });
  }
}

// 這一拍做什麼、可以點誰。結果只給本人看
function tapFor(s, id, beat) {
  const others = aliveSlots(s, id);
  const guess = (ability, targets = others) => ({ ability, targets });
  if (isOut(s, id)) return beat === 0 ? guess('omen') : null;
  const role = s.role[id];
  if (beat === 1) return (role === 'witch' && potionTap(s, id, others)) || guess('omen');
  if (role === 'seer') {
    const fresh = others.filter((t) => !(idOf(t) in s.sides[id]));
    return guess('see', fresh.length ? fresh : others);
  }
  if (s.round === 1) return guess(isWolf(role) ? 'sniff' : 'suspect');
  if (isWolf(role)) return guess('bite', others.filter((t) => !isWolf(s.role[idOf(t)])));
  if (role === 'guard') return guess('guard', others.filter((t) => t !== s.lastGuard));
  return guess('suspect');
}

// 點被咬的人是救他，點別人是下毒。用不了藥時和大家一樣猜
function potionTap(s, id, others) {
  const { heal, poison } = s.potions;
  const victim = heal && s.victim ? s.victim : null;
  const targets = poison ? others : others.filter((t) => t === victim);
  return targets.length ? { ability: 'potion', targets, victim, heal: !!victim && targets.includes(victim), poison } : null;
}

function closeTap(s, rng, beat) {
  // 先算出每個人在做什麼，再改狀態，順序才不會影響結果
  const jobs = s.players.map(({ id }) => ({ id, tap: tapFor(s, id, beat), target: (id in s.done && s.taps[id][beat]) || null }));
  if (beat === 0 && s.round > 1) s.victim = bitten(s, rng, jobs);
  const witch = holder(s, 'witch');
  for (const { id, tap, target } of jobs) {
    if (!tap) { reveal(s, id, { kind: 'calm' }); continue; }
    const { ability } = tap;
    if (['suspect', 'sniff', 'omen'].includes(ability) && target) s.hunches[id].push({ round: s.round, kind: ability, target, hit: null });
    if (ability === 'guard') { s.guarded = target; s.lastGuard = target; }
    if (ability === 'potion' && target) {
      const kind = target === tap.victim ? 'heal' : 'poison';
      s.potions[kind] = false;
      if (kind === 'heal') s.healed = true; else s.poisoned = target;
      reveal(s, id, { kind: 'potion', targets: [target], value: kind });
    } else if (ability === 'see' && target) {
      const value = isWolf(s.role[idOf(target)]) ? 'wolf' : 'good';
      s.sides[id][idOf(target)] = value;
      reveal(s, id, { kind: 'see', targets: [target], value });
    } else if (ability === 'bite' && s.victim) reveal(s, id, { kind: 'bite', targets: [s.victim] });
    // 女巫這時知道誰被咬。解藥用掉後就不再知道
    else if (beat === 0 && id === witch && !isOut(s, id) && s.victim && s.potions.heal) reveal(s, id, { kind: 'victim', targets: [s.victim] });
    else reveal(s, id, { kind: 'calm' });
  }
}

// 狼人各點一個，最多人點的被咬。同票時真人優先，再來隨機；都沒點就隨機咬
function bitten(s, rng, jobs) {
  const bites = jobs.filter((j) => j.tap?.ability === 'bite');
  if (!bites.length) return null;
  const picks = bites.filter((j) => j.target);
  if (!picks.length) return rng.pick(bites[0].tap.targets);
  const count = (t) => picks.filter((j) => j.target === t).length;
  const top = Math.max(...picks.map((j) => count(j.target)));
  const tied = picks.filter((j) => count(j.target) === top);
  const human = tied.filter((j) => !find(s, j.id).isBot);
  return rng.pick(human.length ? human : tied).target;
}

// ---- 出局 ----

function drop(s, now, id, by) {
  s.out[id] = { round: s.round, by };
  s.news.push(id);
  // 被毒倒的獵人不能開槍，但不公開是中毒
  if (s.role[id] === 'hunter' && by !== 'poison' && aliveSlots(s, id).length) s.shooter = id;
  const how = by === 'vote' ? '被投出去了' : by === 'shot' ? '被獵人帶走了' : '昨晚出局了';
  system(s, now, `${nameOf(slot(id), s.players)}${how.replace('獵人', ROLES.hunter.name)}，他是${ROLES[s.role[id]].name}`);
}

function openDawn(s, now) {
  const saved = s.healed || (s.victim && s.guarded === s.victim);
  const dead = [];
  if (s.victim && !saved) dead.push([idOf(s.victim), 'bite']);
  if (s.poisoned && !dead.some(([id]) => slot(id) === s.poisoned)) dead.push([idOf(s.poisoned), 'poison']);
  dead.sort((a, b) => a[0].localeCompare(b[0])); // 順序不透露誰是中毒
  for (const [id, by] of dead) drop(s, now, id, by);
  if (!dead.length) system(s, now, `第 ${s.round} 夜，沒有人出局`);
  s.history.push({ round: s.round, night: [...s.news], vote: null, shot: null });
}

function openDay(s) {
  s.point = {};
  s.ready = {};
  s.told = {};
  s.whispered = {};
  s.news = [];
  s.times = longTimes(alive(s).length, s.pace, s.talk);
}

function judge(s, now) {
  const votes = Object.fromEntries(alive(s).map((p) => [p.id, s.votes[p.id] ?? null]));
  const tally = {};
  let peace = 0;
  for (const target of Object.values(votes)) {
    if (target === PEACE) peace++;
    else if (target) tally[target] = (tally[target] ?? 0) + 1;
  }
  const top = Math.max(0, ...Object.values(tally));
  const lead = Object.keys(tally).filter((id) => tally[id] === top);
  // 同票，或選「不投人」的一樣多，今天就沒有人出局
  const out = lead.length === 1 && top > peace ? lead : [];
  s.lastVote = { round: s.round, votes, tally, peace, out };
  for (const list of Object.values(s.hunches)) {
    for (const h of list) if (h.kind === 'omen' && h.round === s.round) h.hit = out.includes(idOf(h.target));
  }
  s.point = {};
  s.news = [];
  const counts = lead.length ? Object.entries(tally).sort((a, b) => b[1] - a[1]).map(([id, n]) => `${nameOf(slot(id), s.players)} ${n} 票`).join('、') : '沒有人被投';
  write(s, now, { from: null, kind: 'system', text: `投票：${counts}`, votes: voteEntries(votes) });
  if (out.length) drop(s, now, out[0], 'vote');
  else system(s, now, '投票沒有結果，今天沒有人出局');
  s.history.at(-1).vote = s.lastVote;
}

function fire(s, now) {
  const target = s.votesShot;
  s.news = [];
  if (target) {
    s.history.at(-1).shot = { hunter: s.shooter, target: idOf(target) };
    drop(s, now, idOf(target), 'shot');
  }
  s.votesShot = null;
  s.shooter = null;
}

function winnerOf(s) {
  const left = alive(s);
  const wolves = left.filter((p) => isWolf(s.role[p.id])).length;
  if (!wolves) return 'village';
  return wolves * 2 >= left.length ? 'wolf' : null;
}

function finish(s) {
  const team = winnerOf(s);
  const winnerIds = s.players.filter((p) => teamOf(s.role[p.id]) === team).map((p) => p.id);
  for (const list of Object.values(s.hunches)) {
    for (const h of list) {
      if (h.kind === 'suspect') h.hit = isWolf(s.role[idOf(h.target)]);
      else if (h.kind === 'sniff') h.hit = s.role[idOf(h.target)] === 'seer';
      else h.hit ??= false;
    }
  }
  const gained = each(s, (p) => (winnerIds.includes(p.id) ? WIN_POINTS[team] : 0));
  const awards = awardsFor(s, winnerIds);
  for (const a of awards) if (a.id === 'oracle') gained[a.player] += 1;
  for (const [id, points] of Object.entries(gained)) s.scores[id] = (s.scores[id] ?? 0) + points;
  const byVote = s.phase === 'verdict';
  s.result = {
    winners: [team], winnerIds, round: s.round, history: s.history,
    out: Object.keys(s.out), last: [...s.news],
    votes: byVote ? s.lastVote.votes : {}, tally: byVote ? s.lastVote.tally : {}, peace: byVote ? s.lastVote.peace : 0,
    shots: s.history.flatMap((h) => (h.shot ? [h.shot] : [])),
    final: { ...s.role }, initial: { ...s.role }, pool: [], swaps: [], hunches: s.hunches, gained, scores: { ...s.scores }, awards,
  };
}

function awardsFor(s, winnerIds) {
  const awards = [];
  const give = (id, name, score) => {
    const ranked = s.players.map((p) => [score(p.id), p.id]).sort((a, b) => b[0] - a[0]);
    if (ranked[0][0] > 0 && ranked[0][0] > ranked[1][0]) awards.push({ id, name, player: ranked[0][1] });
  };
  const votes = s.history.flatMap((h) => (h.vote ? [h.vote.votes] : []));
  give('oracle', '直覺最準', (id) => s.hunches[id].filter((h) => h.hit).length);
  give('hawk', '抓狼高手', (id) => (isWolf(s.role[id]) ? 0 : votes.filter((v) => v[id] && v[id] !== PEACE && isWolf(s.role[v[id]])).length));
  give('target', '眾矢之的', (id) => votes.reduce((sum, v) => sum + Object.values(v).filter((t) => t === id).length, 0));
  give('liar', '最佳演技', (id) => (isWolf(s.role[id]) && winnerIds.includes(id) && !isOut(s, id) ? 1 : 0));
  return awards;
}

// ---- 說話 ----

// 剛出局的人還能說最後幾句話，之後只有出局的人彼此看得到
const lastWords = (s, id) => ['dawn', 'verdict'].includes(s.phase) && s.news.includes(id);
function canTalk(s, id) {
  if (isOut(s, id)) return s.phase !== 'deal';
  return ['day', 'vote', 'verdict', 'result'].includes(s.phase);
}
// 獵人選好要帶走誰之前，不能先看到大家的身分，也不能看到其他出局的人說的話
const seesAll = (s, id) => isOut(s, id) && s.shooter !== id;
const isGhostTalk = (s, id) => isOut(s, id) && s.phase !== 'result' && !lastWords(s, id);
function hearsNow(s, id) { return isGhostTalk(s, id) ? Object.keys(s.out).filter((x) => seesAll(s, x)) : null; }
function audienceOf(s, id) {
  const hears = hearsNow(s, id);
  return s.players.filter((p) => p.id !== id && (!hears || hears.includes(p.id))).map((p) => p.id);
}

// ---- 玩家動作 ----

function act(s, rng, id, action, now) {
  if (!find(s, id)) return no('no-player');
  const run = Object.hasOwn(ACTIONS, action?.type ?? '') ? ACTIONS[action.type] : null;
  return run ? run(s, id, action, now, rng) : no('bad-action');
}

function choose(s, id, target, now) {
  if (s.phase === 'vote') s.votes[id] = target === null || target === PEACE ? PEACE : idOf(target);
  else if (s.step.kind === 'shot') s.votesShot = target;
  else s.taps[id][s.step.index] = target;
  s.done[id] = true;
  s.touched = now;
  return yes;
}

const ACTIONS = {
  pick(s, id, action, now) {
    const target = Array.isArray(action.targets) && action.targets.length === 1 ? action.targets[0] : null;
    if (s.phase === 'day') return target ? ACTIONS.point(s, id, { target }) : no('bad-target');
    const prompt = promptFor(s, id);
    if (!prompt || prompt.max === 0) return no('not-now');
    if (prompt.done && s.phase !== 'vote') return no('done');
    if (!prompt.targets.includes(target)) return no('bad-target');
    return choose(s, id, target, now);
  },
  skip(s, id, action, now) {
    const prompt = promptFor(s, id);
    if (!prompt?.canSkip || (prompt.done && s.phase !== 'vote')) return no('not-now');
    return choose(s, id, null, now);
  },
  next(s, id) {
    if (!isLook(s)) return no('not-now');
    s.done[id] = true;
    return yes;
  },
  ready(s, id) {
    if (s.phase !== 'day' || (isOut(s, id) && !nobodyPlaying(s))) return no('not-now');
    s.ready[id] = !s.ready[id];
    return yes;
  },
  // 真人都出局後，直接看到結局
  rush(s, id, action, now) {
    if (!isOut(s, id) || !nobodyPlaying(s) || s.phase === 'result') return no('not-now');
    s.rush = true;
    s.endsAt = Math.min(s.endsAt ?? Infinity, now + RUSH);
    return yes;
  },
  point(s, id, { target }) {
    if (s.phase !== 'day' || isOut(s, id)) return no('not-now');
    if (target === null || target === undefined || s.point[id] === target) { delete s.point[id]; return yes; }
    if (!aliveSlots(s, id).includes(target)) return no('bad-target');
    s.point[id] = target;
    return yes;
  },
  say(s, id, action, now, rng) {
    if (!canTalk(s, id)) return no('not-now');
    const text = cleanText(action.text);
    if (!text) return no('empty');
    longBotsHeard(s, rng, write(s, now, { from: id, kind: 'say', text }, hearsNow(s, id)), now);
    return yes;
  },
  claim(s, id, action, now, rng) {
    if (!canTalk(s, id) || isGhostTalk(s, id)) return no('not-now');
    const claim = cleanClaim(s, action);
    if (!claim) return no('bad-claim');
    s.told[id] = true;
    longBotsHeard(s, rng, write(s, now, { from: id, kind: 'claim', ...claim, text: claimText(claim, s.players) }), now);
    return yes;
  },
  whisper(s, id, action, now, rng) {
    if (s.phase !== 'day' || isOut(s, id)) return no('not-now');
    if (s.whispered[id]) return no('used');
    if (action.to === id || !find(s, action.to) || isOut(s, action.to)) return no('bad-target');
    const text = cleanText(action.text);
    if (!text) return no('empty');
    s.whispered[id] = true;
    longBotsHeard(s, rng, write(s, now, { from: id, kind: 'whisper', to: action.to, text }), now);
    return yes;
  },
  // 出局的人只能打字，錄音會送到所有人的裝置
  clip(s, id, action, now) {
    if (!canTalk(s, id) || isGhostTalk(s, id)) return no('not-now');
    if (typeof action.clipId !== 'string' || !action.clipId || action.clipId.length > 80) return no('bad-clip');
    const entry = { from: id, kind: 'clip', clipId: action.clipId, ms: Math.min(15000, Math.max(0, Number(action.ms) || 0)) };
    if (action.to !== undefined && action.to !== null) {
      if (s.phase !== 'day' || isOut(s, id) || s.whispered[id]) return no('used');
      if (action.to === id || !find(s, action.to) || isOut(s, action.to)) return no('bad-target');
      s.whispered[id] = true;
      entry.to = action.to;
    }
    write(s, now, entry, hearsNow(s, id));
    return yes;
  },
};

// ---- 每個人看得到的畫面 ----

function promptFor(s, id) {
  const done = id in s.done;
  const look = { ability: 'look', targets: [], min: 0, max: 0, canSkip: false, done: false, picked: [] };
  const one = { min: 1, max: 1, done };
  switch (s.phase) {
    case 'result': return null;
    case 'night': {
      if (s.step.kind === 'open') return look;
      const tap = tapFor(s, id, s.step.index);
      const picked = s.taps[id][s.step.index];
      // 結算後才問「剛才做了什麼」：以揭示和猜測的紀錄為準，不受藥水用掉的影響
      if (s.step.kind === 'vision') return { ...look, picked: picked ? [picked] : [], did: s.reveals[id].at(-1).kind === 'potion' ? 'potion' : tap?.ability ?? null };
      if (!tap) return look;
      const { ability, targets, ...more } = tap;
      const mates = ability === 'bite' ? Object.fromEntries(wolvesOf(s).filter((w) => w !== id && !isOut(s, w) && s.taps[w][0]).map((w) => [w, s.taps[w][0]])) : null;
      return { ability, targets, ...one, canSkip: true, picked: picked ? [picked] : [], ...more, ...(mates ? { mates } : {}) };
    }
    case 'day':
      if (isOut(s, id)) return look;
      return { ability: 'point', targets: aliveSlots(s, id), ...one, done: false, canSkip: false, picked: s.point[id] ? [s.point[id]] : [] };
    case 'vote': {
      if (isOut(s, id)) return look;
      const mine = s.votes[id];
      return { ability: 'vote', targets: [...aliveSlots(s, id), PEACE], ...one, canSkip: true, picked: mine ? [mine === PEACE ? PEACE : slot(mine)] : [] };
    }
    default:
      if (s.step?.kind === 'shot' && s.step.by === id) return { ability: 'shoot', targets: aliveSlots(s, id), ...one, canSkip: true, picked: s.votesShot ? [s.votesShot] : [] };
      return look;
  }
}

// 最近一次查到或做過的事，整理成可以直接說出口的宣稱
function truthFor(s, id) {
  const role = s.role[id];
  const truth = { type: 'claim', role, targets: [] };
  const last = (kind) => s.reveals[id].findLast((r) => r.kind === kind);
  if (role === 'seer') {
    const seen = last('see');
    if (seen) Object.assign(truth, { targets: seen.targets, result: seen.value });
  } else if (role === 'witch') {
    const used = last('potion');
    if (used?.round === s.round) Object.assign(truth, { targets: used.targets, result: used.value });
  } else if (role === 'guard' && s.guarded) truth.targets = [s.guarded];
  return truth;
}

export function viewFor(s, id, now) {
  if (!find(s, id) || s.phase === 'lobby') return null;
  const over = s.phase === 'result';
  const ghost = isOut(s, id);
  const log = logFor(s, id);
  const claims = {};
  for (const e of log) if (e.kind === 'claim') claims[e.from] = e.role;
  const mates = isWolf(s.role[id]) ? wolvesOf(s) : [];
  const known = (pid) => (over || seesAll(s, id) || isOut(s, pid) || (pid !== id && mates.includes(pid)) ? s.role[pid] : s.sides[id][pid] === 'wolf' ? 'werewolf' : null);
  const outOf = (pid) => (isOut(s, pid) ? { round: s.out[pid].round, by: ['bite', 'poison'].includes(s.out[pid].by) ? 'night' : s.out[pid].by, role: s.role[pid] } : null);
  const talk = canTalk(s, id);
  return structuredClone({
    phase: s.phase, now, since: s.since, endsAt: s.endsAt, step: s.step, pace: s.pace, lesson: false, mode: s.mode, moon: s.moon,
    long: {
      round: s.round,
      left: alive(s).length,
      news: s.news, // 剛出局的人
      vote: ['verdict', 'result'].includes(s.phase) ? s.lastVote : null, // 剛才的票，投完才公開
      canRush: ghost && !over && !s.rush && nobodyPlaying(s),
      rush: s.rush,
      potions: s.role[id] === 'witch' ? s.potions : null,
    },
    me: { id, role: s.role[id], initial: s.role[id], team: teamOf(s.role[id]), out: outOf(id), told: !!s.told[id], truth: ['dawn', 'day', 'vote', 'verdict'].includes(s.phase) && !ghost ? truthFor(s, id) : null },
    deck: s.deck,
    players: s.players.map((p) => ({
      id: p.id, name: p.name, isBot: p.isBot,
      known: known(p.id), side: s.sides[id][p.id] ?? null, claim: claims[p.id] ?? null, out: outOf(p.id),
      silenced: false, silencedUntil: null, ready: !!s.ready[p.id], voted: s.phase === 'vote' && p.id in s.done,
      fire: null, lanterns: null, point: s.phase === 'day' && s.point[p.id] ? idOf(s.point[p.id]) : null,
    })),
    pool: [],
    prompt: promptFor(s, id),
    next: isLook(s) ? { done: id in s.done, waiting: waitFor(s).filter((p) => !(p.id in s.done)).length } : null,
    reveals: s.reveals[id],
    comms: {
      canText: talk, canVoice: talk && !isGhostTalk(s, id), ghost: isGhostTalk(s, id),
      audience: talk ? audienceOf(s, id) : [],
      whispersLeft: s.phase === 'day' && !ghost && !s.whispered[id] ? 1 : 0,
    },
    log,
    result: over ? s.result : null,
  });
}
