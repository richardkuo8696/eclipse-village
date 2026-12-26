// 電腦玩家的推理：只根據自己的 view，抽樣「可能的發牌方式」，
// 用每個人說過的話和自己確知的事替每種可能打分數，得出每個人是狼的機率。
import { isWolf, teamOf } from './abilities.js';
import { readText } from './speech.js';

const HARD = 1e-5;

// 從看得見的紀錄整理出每個人最後的宣稱
export function readClaims(view) {
  const claims = {};
  for (const entry of view.log) {
    if (entry.kind === 'claim') claims[entry.from] = { role: entry.role, targets: entry.targets ?? [], result: entry.result };
    else if (entry.kind === 'say' && entry.text) {
      const { claim } = readText(entry.text, view.players, entry.from);
      if (claim && claims[entry.from]?.role !== claim) claims[entry.from] = { role: claim, targets: [] };
    }
  }
  return claims;
}

export function readAccusations(view) {
  const points = {};
  for (const entry of view.log) {
    if (entry.kind !== 'say' || !entry.text) continue;
    const { accuse } = readText(entry.text, view.players, entry.from);
    if (accuse) points[entry.from] = accuse;
  }
  for (const p of view.players) if (p.point) points[p.id] = p.point;
  return points;
}

function applySwaps(world, claims, own, myId) {
  const now = { ...world };
  const swap = (a, b) => {
    if (!(a in now) || !(b in now)) return;
    [now[a], now[b]] = [now[b], now[a]];
  };
  const moved = {};
  for (const role of ['thief', 'trickster', 'drunk']) {
    const doers = own?.role === role ? [[myId, own]] : [];
    for (const [id, c] of Object.entries(claims)) {
      if (id !== myId && c.role === role && world[`p:${id}`] === role) doers.push([id, c]);
    }
    for (const [id, c] of doers) {
      const [a, b] = c.targets;
      if (role === 'trickster') { if (a && b) { swap(a, b); moved[a] = moved[b] = true; } }
      else if (a) { swap(`p:${id}`, a); moved[`p:${id}`] = moved[a] = true; }
    }
  }
  return { now, moved: Object.keys(moved).filter((k) => k.startsWith('p:')).length };
}

function claimFits(id, claim, world, after) {
  const { role, targets, result } = claim;
  const first = Array.isArray(result) ? result : [result];
  switch (role) {
    case 'seer': return result == null || targets.every((t, i) => world[t] === (first[i] ?? first[0]));
    case 'thief': return result == null || world[targets[0]] === first[0];
    case 'alchemist': return result == null || targets.length < 2
      || (teamOf(world[targets[0]]) === teamOf(world[targets[1]])) === (result === 'same');
    case 'twins': return !targets.length || world[targets[0]] === 'twins';
    case 'insomniac': return result == null || after.now[`p:${id}`] === first[0] || 'soft';
    case 'bellringer': return result == null || after.moved === result || 'soft';
    default: return true;
  }
}

function score(world, view, claims, facts, myId, after, kinds) {
  let w = 1;
  for (const [id, c] of Object.entries(claims)) {
    if (id === myId) continue;
    const real = world[`p:${id}`];
    const honest = c.role === real;
    if (teamOf(real) === 'wolf') w *= honest ? 0.03 : 0.9 / kinds;
    else if (teamOf(real) === 'scapegoat') w *= isWolf(c.role) ? 0.1 : 0.9 / kinds;
    else if (!honest) w *= (isWolf(c.role) ? 0.01 : 0.12) / kinds; // 好人不會自稱是狼
    else {
      const fit = claimFits(id, c, world, after);
      w *= fit === true ? 0.85 : fit === 'soft' ? 0.3 : 0.03;
    }
  }
  for (const fact of facts) if (!fact(world, after)) w *= HARD;
  return w;
}

function gatherFacts(view) {
  const facts = [];
  const others = view.players.filter((p) => p.id !== view.me.id).map((p) => `p:${p.id}`);
  for (const r of view.reveals) {
    if (r.kind === 'pack' || r.kind === 'masters') {
      facts.push((w) => others.every((t) => isWolf(w[t]) === r.targets.includes(t)));
    } else if (r.kind === 'partner') {
      facts.push((w) => others.every((t) => (w[t] === 'twins') === r.targets.includes(t)));
    } else if (r.kind === 'compare') {
      facts.push((w) => (teamOf(w[r.targets[0]]) === teamOf(w[r.targets[1]])) === (r.value === 'same'));
    } else if (r.kind === 'self') {
      facts.push((w, after) => after.now[r.targets[0]] === r.role || r.role !== view.me.initial);
    }
  }
  return facts;
}

export function infer(view, rng, { mine = true, steps = 1500 } = {}) {
  const myId = view.me.id;
  const slots = [...view.players.map((p) => `p:${p.id}`), ...view.pool.map((c) => c.target)];
  const claims = readClaims(view);
  const fixed = {};
  let own = null;
  if (mine) {
    fixed[`p:${myId}`] = view.me.initial;
    for (const r of view.reveals) if (['see', 'steal', 'peek', 'pack'].includes(r.kind)) Object.assign(fixed, r.roles);
    if (view.me.truth) own = view.me.truth;
  }
  const facts = mine ? gatherFacts(view) : [];
  const shown = view.reveals.filter((r) => r.kind === 'crow');
  for (const r of shown) facts.push((w, after) => after.now[r.targets[0]] === r.role || (r.role === 'drunk' && w[r.targets[0]] !== 'drunk'));

  const left = [...view.deck];
  for (const role of Object.values(fixed)) {
    const i = left.indexOf(role);
    if (i >= 0) left.splice(i, 1);
  }
  const free = slots.filter((s) => !(s in fixed));
  const kinds = new Set(view.deck).size;
  const world = { ...fixed };
  rng.shuffle(left).forEach((role, i) => { if (free[i]) world[free[i]] = role; });

  const evaluate = () => {
    const after = applySwaps(world, claims, own, myId);
    return { after, w: score(world, view, claims, facts, myId, after, kinds) };
  };
  let current = evaluate();
  const wolf = {}, goat = {}, self = {};
  let clear = 0, total = 0;
  const burn = Math.floor(steps / 4);
  for (let step = 0; step < steps; step++) {
    if (free.length > 1) {
      const a = rng.pick(free), b = rng.pick(free);
      if (world[a] !== world[b]) {
        [world[a], world[b]] = [world[b], world[a]];
        const next = evaluate();
        if (rng.next() < next.w / current.w) current = next;
        else [world[a], world[b]] = [world[b], world[a]];
      }
    }
    if (step < burn) continue;
    total++;
    let any = false;
    for (const p of view.players) {
      const role = current.after.now[`p:${p.id}`];
      if (isWolf(role)) { wolf[p.id] = (wolf[p.id] ?? 0) + 1; any = true; }
      if (role === 'scapegoat') goat[p.id] = (goat[p.id] ?? 0) + 1;
      if (p.id === myId) self[teamOf(role)] = (self[teamOf(role)] ?? 0) + 1;
    }
    if (!any) clear++;
  }
  for (const map of [wolf, goat, self]) for (const k of Object.keys(map)) map[k] /= total;
  return { wolf, goat, self, clear: clear / total, claims };
}
