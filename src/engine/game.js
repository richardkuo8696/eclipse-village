// 《月蝕村》規則引擎。純邏輯：時間與亂數種子都由外部給，狀態可以整包存檔。
import { MOONS } from '../shared/moons.js';
import { ROLES } from '../shared/roles.js';
import { beatsFor, EYES, isWolf, tapFor, teamOf, zonesOf } from './abilities.js';
import { countVotes, decideWinners, PEACE } from './judge.js';
import {
  checkDeck, deckFor, DEFAULT_MODE, lessonDeck, MAX_PLAYERS, MIN_PLAYERS, MODES, MOON_CARDS, moonsFor, phaseTimes,
} from './modes.js';
import { makeRng } from './rng.js';
import { claimText, nameOf } from './speech.js';
import { nextBotTime, planBots, runBots, botsHeard } from './bots.js';

const VERSION = 1;
const TEXT_MAX = 200;
const LOG_MAX = 400;
const POOL = ['c:0', 'c:1', 'c:2'];
const WIN_POINTS = { village: 2, wolf: 3, scapegoat: 4 };
const TALK = ['day', 'vote', 'result'];
const PACES = ['timed', 'wait'];
const no = (error) => ({ ok: false, error });
const yes = { ok: true };
const slot = (id) => `p:${id}`;
const idOf = (target) => target.slice(2);

// pace：'timed' 有倒數；'wait' 沒有倒數，等真人做完才往下。
// talk：討論幾秒。給了就一定倒數，'wait' 也一樣。
// lesson：正在上第一課的玩家代號。固定用新手玩法，他一定是預言家，其他人之中一定有狼。
export function createGame({ players, mode = DEFAULT_MODE, moon = 'random', seed = 1, deck, scores = {}, pace = 'timed', talk = null, lesson = null }) {
  if (lesson !== null) { mode = DEFAULT_MODE; moon = 'calm'; }
  if (!Object.hasOwn(MODES, mode)) throw new Error(`沒有這個模式：${mode}`);
  const n = players.length;
  if (n < MIN_PLAYERS || n > MAX_PLAYERS) throw new Error(`需要 ${MIN_PLAYERS} 到 ${MAX_PLAYERS} 人`);
  if (new Set(players.map((p) => p.id)).size !== n) throw new Error('玩家代號重複');
  if (!PACES.includes(pace)) throw new Error(`沒有這種節奏：${pace}`);
  if (talk !== null && !(talk >= 30 && talk <= 1800)) throw new Error('討論時間要在 30 秒到 30 分鐘之間');
  if (lesson !== null && !players.some((p) => p.id === lesson)) throw new Error('上課的玩家不在名單裡');
  const list = lesson !== null ? lessonDeck(n) : deck ? [...deck] : deckFor(mode, n);
  const problem = checkDeck(list, n);
  if (problem) throw new Error(problem);
  if (moon !== 'random' && !Object.hasOwn(MOONS, moon)) throw new Error(`沒有這個月相：${moon}`);

  const s = { v: VERSION, rng: seed >>> 0, mode, deck: list, scores: { ...scores }, phase: 'lobby', pace, talk, lesson, simple: !!MODES[mode].simple };
  s.beats = beatsFor(list, s.simple);
  const rng = makeRng(s);
  // 指定的月相若人數不夠，就改成平靜月
  if (moon === 'random') s.moon = rng.weighted(moonsFor(mode, n));
  else s.moon = MOONS[moon].minPlayers <= n ? moon : 'calm';
  s.players = players.map(({ id, name, isBot }) => ({ id, name, isBot: !!isBot }));
  return wrap(s);
}

export function restoreGame(json) {
  const s = typeof json === 'string' ? JSON.parse(json) : structuredClone(json);
  if (s?.v !== VERSION) throw new Error('存檔版本不符');
  // 舊版存檔沒有這些欄位，照當時的規則繼續
  return wrap({ pace: 'timed', talk: null, lesson: null, simple: false, beats: 3, ...s });
}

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
      // 每輪最多前進一步，直到追上現在的時間
      for (let guard = 0; guard < 500; guard++) {
        const due = runBots(s, rng, now, (id, action, at) => act(s, rng, id, action, at), viewFor);
        const moved = advance(s, rng, now);
        if (!due && !moved) break;
        changed = true;
      }
      return changed;
    },
    viewFor: (id, now) => viewFor(s, id, now),
    // 玩家離線時交給電腦代打，回來再換回來
    setBot(id, isBot, now) {
      const p = find(s, id);
      if (!p || p.isBot === !!isBot) return;
      p.isBot = !!isBot;
      if (s.phase !== 'lobby') planBots(s, rng, now, [id]);
    },
    // 下一次有事情發生的時間，沒有就是 Infinity
    nextWake() { return Math.min(s.endsAt ?? Infinity, nextBotTime(s)); },
    serialize: () => JSON.stringify(s),
  };
  return game;
}

const find = (s, id) => s.players.find((p) => p.id === id);
const each = (s, make) => Object.fromEntries(s.players.map((p) => [p.id, make(p)]));

// ---- 階段推進 ----

function enter(s, rng, phase, now, length, step = null) {
  s.phase = phase;
  s.step = step;
  s.since = now;
  const open = s.pace === 'wait' && !(phase === 'day' && s.talk);
  s.endsAt = length === null || open ? null : now + length;
  s.done = {};
  planBots(s, rng, now);
}

function deal(s, rng, now) {
  s.times = phaseTimes(s.mode, s.moon, s.players.length, s.pace, s.talk);
  const cards = dealCards(s, rng);
  s.dealt = cards;
  s.now = structuredClone(cards);
  s.role = each(s, (p) => cards[slot(p.id)]); // 每個人自己以為的身分
  s.taps = each(s, () => []);
  s.known = each(s, () => ({}));
  s.reveals = each(s, () => []);
  s.shown = {};
  s.lanterns = {};
  s.point = {};
  s.ready = {};
  s.votes = {};
  s.whispered = {};
  s.log = [];
  s.nextLog = 1;
  s.swaps = [];
  s.silenced = [];
  s.fires = null;
  s.result = null;
  enter(s, rng, 'deal', now, s.times.deal);
}

function dealCards(s, rng) {
  const slots = [...s.players.map((p) => slot(p.id)), ...POOL];
  let order = rng.shuffle(s.deck);
  if (s.lesson !== null) order = lessonOrder(s, rng);
  else if (MODES[s.mode].coop && s.players.some((p) => p.isBot)) order = coopOrder(s, rng);
  return Object.fromEntries(slots.map((key, i) => [key, order[i]]));
}

// 第一課：學的人拿預言家，其他人之中至少有一隻狼
function lessonOrder(s, rng) {
  const rest = rng.shuffle(s.deck);
  const take = (test) => rest.splice(rest.findIndex(test), 1)[0];
  const seer = take((r) => r === 'seer');
  const wolf = take(isWolf);
  const others = rng.shuffle([wolf, ...rest.splice(0, s.players.length - 2)]);
  return [...s.players.map((p) => (p.id === s.lesson ? seer : others.pop())), ...rest];
}

// 合作模式：真人一開始都是村民陣營，而且電腦之中一定有狼
function coopOrder(s, rng) {
  const good = rng.shuffle(s.deck.filter((r) => teamOf(r) === 'village'));
  const wolves = rng.shuffle(s.deck.filter(isWolf));
  const humans = s.players.filter((p) => !p.isBot);
  if (good.length < humans.length) return rng.shuffle(s.deck);
  const forHumans = good.slice(0, humans.length);
  const lead = wolves[0];
  const rest = rng.shuffle([...good.slice(humans.length), ...wolves.slice(1), ...s.deck.filter((r) => !isWolf(r) && teamOf(r) !== 'village')]);
  const bots = s.players.filter((p) => p.isBot);
  const forBots = rng.shuffle([lead, ...rest.splice(0, bots.length - 1)]);
  return [...s.players.map((p) => (p.isBot ? forBots.pop() : forHumans.pop())), ...rest];
}

function advance(s, rng, now) {
  if (s.phase === 'lobby' || s.phase === 'result') return false;
  if (!finished(s, now)) return false;
  const at = Math.min(now, s.endsAt ?? now);
  const t = s.times;
  const step = s.step;
  switch (s.phase) {
    case 'deal':
      openNight(s);
      enter(s, rng, 'night', at, t.open, { index: 0, total: s.beats, kind: 'open' });
      break;
    case 'night':
      if (step.kind === 'tap') {
        closeTap(s, rng, step.index);
        enter(s, rng, 'night', at, t.vision, { ...step, kind: 'vision' });
      } else {
        const index = step.kind === 'open' ? 0 : step.index + 1;
        if (index < s.beats) enter(s, rng, 'night', at, t.tap, { index, total: s.beats, kind: 'tap' });
        else { openDawn(s, rng, at); enter(s, rng, 'dawn', at, t.dawn); }
      }
      break;
    case 'dawn':
      openDay(s, rng, at);
      enter(s, rng, 'day', at, t.day);
      break;
    case 'day':
      s.fires = null;
      s.silenced = [];
      enter(s, rng, 'vote', at, t.vote);
      break;
    case 'vote':
      finish(s);
      enter(s, rng, 'result', at, null);
      break;
    default: throw new Error(`未知階段：${s.phase}`);
  }
  return true;
}

const humansOf = (s) => s.players.filter((p) => !p.isBot);
// 只需要看、不需要選的時段，看完按「下一步」
const isLook = (s) => ['deal', 'dawn'].includes(s.phase) || (s.phase === 'night' && s.step.kind !== 'tap');

function finished(s, now) {
  if (s.endsAt !== null && now >= s.endsAt) return true;
  const humans = humansOf(s);
  // 全是電腦時照時間走；沒有倒數就直接往下
  if (isLook(s)) return humans.length ? humans.every((p) => p.id in s.done) : s.endsAt === null;
  const all = (map) => s.players.every((p) => p.id in map);
  if (s.phase === 'night' && s.step.kind === 'tap') return all(s.done) && now >= s.since + s.times.tapMin;
  if (s.phase === 'vote') return all(s.done) && now >= s.touched + s.times.voteSettle;
  if (s.phase === 'day') {
    return humans.length > 0 && humans.every((p) => s.ready[p.id]) && now >= s.since + s.times.dayMin;
  }
  return false;
}

// ---- 夜晚 ----

const wolvesOf = (s) => s.players.filter((p) => isWolf(s.dealt[slot(p.id)])).map((p) => p.id);
const isLone = (s, id) => { const w = wolvesOf(s); return w.length === 1 && w[0] === id; };

function reveal(s, id, entry) {
  const step = s.step?.kind === 'tap' ? s.step.index + 1 : s.phase === 'night' ? s.beats + 1 : 0;
  const full = { step, targets: [], ...entry };
  if (full.roles) {
    Object.assign(s.known[id], full.roles);
    const names = Object.values(full.roles);
    if (names.length === 1) [full.role] = names;
  }
  s.reveals[id].push(full);
}

function openNight(s) {
  const wolves = wolvesOf(s);
  const roles = (ids) => Object.fromEntries(ids.map((id) => [slot(id), s.dealt[slot(id)]]));
  for (const { id } of s.players) {
    const role = s.dealt[slot(id)];
    const mates = wolves.filter((w) => w !== id);
    const twins = s.players.filter((p) => p.id !== id && s.dealt[slot(p.id)] === 'twins').map((p) => p.id);
    if (isWolf(role)) reveal(s, id, { kind: 'pack', targets: mates.map(slot), roles: roles(mates) });
    else if (role === 'minion') reveal(s, id, { kind: 'masters', targets: wolves.map(slot), roles: roles(wolves) });
    else if (role === 'twins') reveal(s, id, { kind: 'partner', targets: twins.map(slot), roles: roles(twins) });
    else reveal(s, id, { kind: 'calm' });
  }
}

const tapAt = (s, id, beat) => tapFor(s.dealt[slot(id)], beat, { loneWolf: isLone(s, id), simple: s.simple });
const tapOf = (s, id) => tapAt(s, id, s.step.index);

function tapTargets(s, id) {
  const tap = tapOf(s, id);
  const zones = zonesOf(tap);
  // 同一種動作要做兩次時，不能選同一個目標
  const before = s.taps[id].filter((t, beat) => t && beat < s.step.index && tapAt(s, id, beat) === tap);
  return [
    ...(zones.includes('p') ? s.players.filter((p) => p.id !== id).map((p) => slot(p.id)) : []),
    ...(zones.includes('c') ? POOL : []),
  ].filter((t) => !before.includes(t));
}

// 一拍結束：同時結算，並給每個人剛好一則揭示
function closeTap(s, rng, beat) {
  for (const { id } of s.players) {
    if (!(id in s.done)) s.taps[id][beat] = null;
    const tap = tapOf(s, id);
    const target = s.taps[id][beat];
    const look = (targets) => Object.fromEntries(targets.map((t) => [t, s.dealt[t]]));
    if (tap === 'sink' && !target) s.taps[id][beat] = rng.pick(POOL); // 酒鬼一定會換
    if (tap === 'lantern' && target) s.lanterns[idOf(target)] = (s.lanterns[idOf(target)] ?? 0) + 1;

    if (target && tap === 'see') {
      const seen = target.startsWith('c:') ? [target, POOL[(POOL.indexOf(target) + 1) % MOON_CARDS]] : [target];
      reveal(s, id, { kind: 'see', targets: seen, roles: look(seen) });
    } else if (target && tap === 'peek') reveal(s, id, { kind: 'peek', targets: [target], roles: look([target]) });
    else if (target && tap === 'steal') {
      reveal(s, id, { kind: 'steal', targets: [target], roles: look([target]) });
      s.role[id] = s.dealt[target];
      s.known[id][target] = 'thief';
    } else if (tap === 'compare' && beat === 1 && target && s.taps[id][0]) {
      const pair = [s.taps[id][0], target];
      reveal(s, id, { kind: 'compare', targets: pair, value: teamOf(s.dealt[pair[0]]) === teamOf(s.dealt[pair[1]]) ? 'same' : 'different' });
    } else reveal(s, id, { kind: 'calm' });
  }
}

function swapCards(s, by, a, b) {
  [s.now[a], s.now[b]] = [s.now[b], s.now[a]];
  s.swaps.push({ by, a, b });
}

const holders = (s, role) => s.players.filter((p) => s.dealt[slot(p.id)] === role).map((p) => p.id);

function openDawn(s, rng, now) {
  // 用卡片編號追蹤，換回原位就不算被換過
  const ids = Object.fromEntries(Object.keys(s.dealt).map((key) => [key, key]));
  const swap = (by, a, b) => { swapCards(s, by, a, b); [ids[a], ids[b]] = [ids[b], ids[a]]; };
  for (const id of holders(s, 'thief')) if (s.taps[id][0]) swap(id, slot(id), s.taps[id][0]);
  for (const id of holders(s, 'trickster')) if (s.taps[id][0] && s.taps[id][1]) swap(id, s.taps[id][0], s.taps[id][1]);
  for (const id of holders(s, 'drunk')) swap(id, slot(id), s.taps[id][0]);
  const moved = s.players.filter((p) => ids[slot(p.id)] !== slot(p.id)).length;

  for (const { id } of s.players) {
    const role = s.dealt[slot(id)];
    if (role === 'insomniac') {
      s.role[id] = s.now[slot(id)];
      reveal(s, id, { kind: 'self', targets: [slot(id)], role: s.role[id] });
    } else if (role === 'bellringer') reveal(s, id, { kind: 'bells', value: moved });
    else reveal(s, id, { kind: 'calm' });
  }

  const open = (target) => {
    if (s.shown[target]) return;
    s.shown[target] = s.now[target];
    for (const { id } of s.players) reveal(s, id, { kind: 'crow', targets: [target], roles: { [target]: s.now[target] } });
    system(s, now, `${nameOf(target, s.players)}亮了：${ROLES[s.now[target]].name}`);
  };
  for (const id of holders(s, 'rooster')) if (s.taps[id][0]) open(s.taps[id][0]);
  if (s.moon === 'bright') open(rng.pick(POOL.filter((t) => !s.shown[t])));
  if (s.moon === 'mirror') {
    const [a, b] = rng.shuffle(s.players);
    swap('moon', slot(a.id), slot(b.id));
  }
  // 噤聲在天亮就公開是誰，但不公開是誰做的
  for (const id of holders(s, 'hushwolf')) if (s.taps[id][0]) s.silenced.push(idOf(s.taps[id][0]));
}

// ---- 白天 ----

function openDay(s, rng, now) {
  s.silencedUntil = now + s.times.silence;
  if (s.moon === 'twinfires') {
    const order = rng.shuffle(s.players);
    s.fires = Object.fromEntries(order.map((p, i) => [p.id, i % 2]));
    s.splitUntil = now + s.times.split;
  }
}

const fireOf = (s, id, now) => (s.phase === 'day' && s.fires && now < s.splitUntil ? s.fires[id] : null);
const isSilenced = (s, id, now) => (s.phase === 'dawn' && s.silenced.includes(id))
  || (s.phase === 'day' && s.silenced.includes(id) && now < s.silencedUntil);
const canTalk = (s, id, now) => TALK.includes(s.phase) && !isSilenced(s, id, now);

function audienceOf(s, id, now) {
  const fire = fireOf(s, id, now);
  return s.players.filter((p) => p.id !== id && fireOf(s, p.id, now) === fire).map((p) => p.id);
}

function write(s, now, entry, hears) {
  s.log.push({ id: s.nextLog++, at: now, ...entry, ...(hears ? { hears } : {}) });
  if (s.log.length > LOG_MAX) s.log.shift();
  return s.log[s.log.length - 1];
}
const system = (s, now, text) => write(s, now, { from: null, kind: 'system', text });

// 雙營火時記下誰聽得到，其他時候所有人都聽得到
function hearsNow(s, id, now) {
  return fireOf(s, id, now) === null ? null : [id, ...audienceOf(s, id, now)];
}

const cleanText = (text) => (typeof text === 'string' ? text.trim().slice(0, TEXT_MAX) : '');

// ---- 玩家動作 ----

function act(s, rng, id, action, now) {
  if (!find(s, id)) return no('no-player');
  const run = Object.hasOwn(ACTIONS, action?.type ?? '') ? ACTIONS[action.type] : null;
  if (!run) return no('bad-action');
  return run(s, id, action, now, rng);
}

function pickOne(action) {
  return Array.isArray(action.targets) && action.targets.length === 1 ? action.targets[0] : null;
}

const ACTIONS = {
  pick(s, id, action, now) {
    const target = pickOne(action);
    if (s.phase === 'day') return target ? ACTIONS.point(s, id, { target }) : no('bad-target');
    const prompt = promptFor(s, id);
    if (!prompt || prompt.max === 0) return no('not-now');
    if (prompt.done && s.phase !== 'vote') return no('done'); // 投票在結束前都可以改
    if (!prompt.targets.includes(target)) return no('bad-target');
    if (s.phase === 'vote') s.votes[id] = target === PEACE ? PEACE : idOf(target);
    else s.taps[id][s.step.index] = target;
    s.done[id] = true;
    s.touched = now;
    return yes;
  },
  skip(s, id, action, now) {
    const prompt = promptFor(s, id);
    if (!prompt?.canSkip || (prompt.done && s.phase !== 'vote')) return no('not-now');
    if (s.phase === 'vote') s.votes[id] = PEACE;
    else s.taps[id][s.step.index] = null;
    s.done[id] = true;
    s.touched = now;
    return yes;
  },
  next(s, id) {
    if (!isLook(s)) return no('not-now');
    s.done[id] = true;
    return yes;
  },
  ready(s, id) {
    if (s.phase !== 'day') return no('not-now');
    s.ready[id] = !s.ready[id];
    return yes;
  },
  point(s, id, { target }) {
    if (s.phase !== 'day') return no('not-now');
    if (target === null || target === undefined) { delete s.point[id]; return yes; }
    if (!s.players.some((p) => p.id !== id && slot(p.id) === target)) return no('bad-target');
    if (s.point[id] === target) delete s.point[id]; // 再點一次就收回
    else s.point[id] = target;
    return yes;
  },
  say(s, id, action, now, rng) {
    if (!canTalk(s, id, now)) return no('silenced');
    const text = cleanText(action.text);
    if (!text) return no('empty');
    const entry = write(s, now, { from: id, kind: 'say', text }, hearsNow(s, id, now));
    botsHeard(s, rng, entry, now);
    return yes;
  },
  claim(s, id, action, now, rng) {
    if (!canTalk(s, id, now)) return no('silenced');
    const claim = cleanClaim(s, action);
    if (!claim) return no('bad-claim');
    const entry = write(s, now, { from: id, kind: 'claim', ...claim, text: claimText(claim, s.players) }, hearsNow(s, id, now));
    botsHeard(s, rng, entry, now);
    return yes;
  },
  whisper(s, id, action, now, rng) {
    if (s.phase !== 'day' || !canTalk(s, id, now)) return no('not-now');
    if (s.whispered[id]) return no('used');
    if (!audienceOf(s, id, now).includes(action.to)) return no('bad-target');
    const text = cleanText(action.text);
    if (!text) return no('empty');
    s.whispered[id] = true;
    const entry = write(s, now, { from: id, kind: 'whisper', to: action.to, text }, hearsNow(s, id, now));
    botsHeard(s, rng, entry, now);
    return yes;
  },
  clip(s, id, action, now) {
    if (!canTalk(s, id, now)) return no('silenced');
    if (typeof action.clipId !== 'string' || !action.clipId || action.clipId.length > 80) return no('bad-clip');
    const ms = Math.min(15000, Math.max(0, Number(action.ms) || 0));
    const entry = { from: id, kind: 'clip', clipId: action.clipId, ms };
    if (action.to !== undefined && action.to !== null) {
      if (s.phase !== 'day' || s.whispered[id]) return no('used');
      if (!audienceOf(s, id, now).includes(action.to)) return no('bad-target');
      s.whispered[id] = true;
      entry.to = action.to;
    }
    write(s, now, entry, hearsNow(s, id, now));
    return yes;
  },
};

// 宣稱只檢查格式，內容可以說謊
function cleanClaim(s, { role, target, targets = target ? [target] : [], result }) {
  if (!s.deck.includes(role)) return null;
  const valid = [...s.players.map((p) => slot(p.id)), ...POOL];
  if (!Array.isArray(targets) || targets.length > 2 || targets.some((t) => !valid.includes(t))) return null;
  const okRole = (r) => typeof r === 'string' && Object.hasOwn(ROLES, r);
  const okResult = result === undefined || result === null || result === 'same' || result === 'different'
    || okRole(result) || (Number.isInteger(result) && result >= 0 && result <= s.players.length)
    || (Array.isArray(result) && result.length > 0 && result.length <= 2 && result.every(okRole));
  if (!okResult) return null;
  return { role, targets: [...targets], ...(targets.length ? { target: targets[0] } : {}), ...(result != null ? { result } : {}) };
}

// ---- 結算 ----

function finish(s) {
  const final = each(s, (p) => s.now[slot(p.id)]);
  const votes = each(s, (p) => s.votes[p.id] ?? null);
  const { tally, peace, out, shots } = countVotes(votes, final, s.moon);
  const { teams, winners } = decideWinners(final, out);
  const gained = each(s, () => 0);
  for (const id of winners) gained[id] += WIN_POINTS[teamOf(final[id])];

  const hunches = {};
  for (const { id } of s.players) {
    const role = s.dealt[slot(id)];
    for (let beat = 0; beat < s.beats; beat++) {
      const tap = tapAt(s, id, beat);
      const target = s.taps[id][beat];
      if (!target || !['suspect', 'sniff', 'omen'].includes(tap)) continue;
      if (tap === 'suspect' && (isWolf(role) || role === 'minion')) continue; // 早就知道答案，不算猜中
      const hit = tap === 'suspect' ? isWolf(s.dealt[target])
        : tap === 'sniff' ? EYES.includes(s.dealt[target])
          : out.includes(idOf(target));
      (hunches[id] ??= []).push({ kind: tap, target, hit });
      if (hit) gained[id] += 1;
    }
  }
  for (const [id, points] of Object.entries(gained)) s.scores[id] = (s.scores[id] ?? 0) + points;

  s.result = {
    winners: teams, winnerIds: winners, out, votes, tally, peace, shots, final,
    initial: each(s, (p) => s.dealt[slot(p.id)]),
    pool: POOL.map((t) => s.now[t]),
    swaps: s.swaps, hunches, gained, scores: { ...s.scores },
    awards: awardsFor(s, { final, votes, tally, out, winners, hunches }),
  };
}

function awardsFor(s, { final, votes, tally, out, winners, hunches }) {
  const awards = [];
  const give = (id, name, player) => { if (player) awards.push({ id, name, player }); };
  const best = (score) => {
    const ranked = s.players.map((p) => [score(p.id), p.id]).sort((a, b) => b[0] - a[0]);
    return ranked[0][0] > 0 && ranked[0][0] > ranked[1][0] ? ranked[0][1] : null;
  };
  give('oracle', '直覺最準', best((id) => (hunches[id] ?? []).filter((h) => h.hit).length));
  give('target', '眾矢之的', best((id) => tally[id] ?? 0));
  give('liar', '最佳演技', best((id) => (isWolf(final[id]) && winners.includes(id) && !tally[id] ? 1 : 0)));
  give('hawk', '一票命中', best((id) => (isWolf(final[votes[id]] ?? 'villager') && out.includes(votes[id]) && !isWolf(final[id]) ? 1 : 0)));
  give('dizzy', '換了又換', best((id) => s.swaps.filter((w) => w.a === slot(id) || w.b === slot(id)).length - 1));
  return awards;
}

// ---- 每個人看得到的畫面 ----

// 任何進行中的階段都有 prompt，所以每個人隨時都有事做，形式也都一樣。
function promptFor(s, id) {
  const done = id in s.done;
  const others = s.players.filter((p) => p.id !== id).map((p) => slot(p.id));
  const look = { ability: 'look', targets: [], min: 0, max: 0, canSkip: false, done: false, picked: [] };
  switch (s.phase) {
    case 'deal':
    case 'dawn': return look;
    case 'night': {
      if (s.step.kind === 'open') return look;
      const picked = s.taps[id][s.step.index];
      // 看結果時附上剛才做了什麼，畫面才能寫「你猜小鹿是狼人」
      if (s.step.kind === 'vision') return { ...look, picked: picked ? [picked] : [], did: tapOf(s, id) };
      return { ability: tapOf(s, id), targets: tapTargets(s, id), min: 1, max: 1, canSkip: true, done, picked: picked ? [picked] : [] };
    }
    case 'day': return { ability: 'point', targets: others, min: 1, max: 1, canSkip: false, done: false, picked: s.point[id] ? [s.point[id]] : [] };
    case 'vote': {
      const mine = s.votes[id];
      return { ability: 'vote', targets: [...others, PEACE], min: 1, max: 1, canSkip: true, done, picked: mine ? [mine === PEACE ? PEACE : slot(mine)] : [] };
    }
    default: return null;
  }
}

// 把自己真正做過、看過的事整理成一則可以直接送出的宣稱
function truthFor(s, id) {
  const role = s.dealt[slot(id)];
  const truth = { type: 'claim', role, targets: [] };
  const [first, second] = s.taps[id];
  const find1 = (kind) => s.reveals[id].find((r) => r.kind === kind);
  const fill = (r) => { if (r) { truth.targets = r.targets; truth.result = r.targets.map((t) => r.roles[t]); } };
  if (role === 'seer') fill(find1('see'));
  else if (role === 'thief') fill(find1('steal'));
  else if (role === 'trickster' && first && second) truth.targets = [first, second];
  else if ((role === 'drunk' || role === 'rooster') && first) truth.targets = [first];
  else if (role === 'twins') truth.targets = find1('partner')?.targets ?? [];
  else if (role === 'insomniac') truth.result = find1('self')?.role;
  else if (role === 'bellringer') truth.result = find1('bells')?.value;
  else if (role === 'alchemist') { const r = find1('compare'); if (r) { truth.targets = r.targets; truth.result = r.value; } }
  if (truth.result === undefined) delete truth.result;
  return truth;
}

function logFor(s, id) {
  const out = [];
  for (const { hears, ...entry } of s.log) {
    if (hears && !hears.includes(id)) {
      // 悄悄話的「誰傳給誰」是公開的，其他對話隔著營火聽不到
      if (!entry.to) continue;
    }
    if (entry.to && entry.to !== id && entry.from !== id) {
      const { text, clipId, ms, ...rest } = entry;
      out.push(rest);
    } else out.push(entry);
  }
  return out;
}

export function viewFor(s, id, now) {
  if (!find(s, id) || s.phase === 'lobby') return null;
  const log = logFor(s, id);
  const claims = {};
  for (const e of log) if (e.kind === 'claim') claims[e.from] = e.role;
  const over = s.phase === 'result';
  const dayOn = ['dawn', 'day', 'vote', 'result'].includes(s.phase);
  const known = { ...s.known[id], ...s.shown };
  const muted = (pid) => isSilenced(s, pid, now);
  return structuredClone({
    phase: s.phase, now, since: s.since, endsAt: s.endsAt, step: s.step, pace: s.pace, lesson: s.lesson === id, mode: s.mode, moon: s.moon,
    me: {
      id, role: s.role[id], initial: s.dealt[slot(id)], team: teamOf(s.role[id]),
      truth: dayOn ? truthFor(s, id) : null,
    },
    deck: s.deck,
    players: s.players.map((p) => ({
      id: p.id, name: p.name, isBot: p.isBot,
      known: known[slot(p.id)] ?? null, claim: claims[p.id] ?? null,
      silenced: muted(p.id), silencedUntil: muted(p.id) ? s.silencedUntil ?? null : null,
      ready: !!s.ready[p.id], voted: s.phase === 'vote' && p.id in s.done,
      fire: fireOf(s, p.id, now), lanterns: dayOn && !s.simple ? s.lanterns[p.id] ?? 0 : null, point: s.point[p.id] ? idOf(s.point[p.id]) : null,
    })),
    pool: POOL.map((target) => ({ target, known: known[target] ?? null, open: target in s.shown })),
    prompt: promptFor(s, id),
    next: isLook(s) ? { done: id in s.done, waiting: humansOf(s).filter((p) => !(p.id in s.done)).length } : null,
    reveals: s.reveals[id],
    comms: {
      canText: canTalk(s, id, now), canVoice: canTalk(s, id, now),
      audience: canTalk(s, id, now) ? audienceOf(s, id, now) : [],
      whispersLeft: s.phase === 'day' && !s.whispered[id] ? 1 : 0,
    },
    log,
    result: over ? s.result : null,
  });
}
