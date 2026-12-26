// 多夜玩法的推理：列出所有可能的狼人組合，依公開紀錄和自己確知的事打分數，
// 得出每個人是狼的機率。12 人 4 狼也只有 495 種，可以全部算完。
import { isWolf } from './abilities.js';
import { PEACE } from './judge.js';
import { readText } from './speech.js';

const UNIQUE = ['seer', 'witch', 'hunter', 'guard'];

// 每個人宣稱的角色，以及自稱預言家的人說過的查驗結果
export function readLongClaims(view) {
  const claims = {};
  for (const e of view.log) {
    if (!e.from) continue;
    const c = claims[e.from] ?? { role: null, results: {} };
    if (e.kind === 'claim') {
      c.role = e.role;
      if (e.role === 'seer' && e.target && (e.result === 'wolf' || e.result === 'good')) c.results[e.target.slice(2)] = e.result;
    } else if (e.kind === 'say' && e.text) {
      const { claim, accuse, trust } = readText(e.text, view.players, e.from);
      if (claim) c.role = claim;
      // 打字說「我是預言家，小鹿是狼人」也算報告結果
      if (claim === 'seer' && accuse) c.results[accuse] = 'wolf';
      if (claim === 'seer' && trust) c.results[trust] = 'good';
    }
    if (c.role) claims[e.from] = c;
  }
  return claims;
}

function* combos(list, k, from = 0, got = []) {
  if (got.length === k) { yield got; return; }
  for (let i = from; i <= list.length - (k - got.length); i++) yield* combos(list, k, i + 1, [...got, list[i]]);
}

// mine 為 false 時只看公開資訊，用來猜大家怎麼想
export function inferLong(view, { mine = true } = {}) {
  const me = view.me.id;
  const role = {}; // 確定的身分
  for (const p of view.players) if (p.out) role[p.id] = p.out.role;
  const sure = {}; // 確定是不是狼
  for (const [id, r] of Object.entries(role)) sure[id] = isWolf(r);
  if (mine) {
    role[me] = view.me.role;
    sure[me] = isWolf(view.me.role);
    for (const p of view.players) {
      if (p.side) sure[p.id] = p.side === 'wolf';
      if (sure[me] && p.id !== me) sure[p.id] = isWolf(p.known ?? 'villager'); // 狼人認得所有同伴
    }
  }
  const total = view.deck.filter(isWolf).length;
  const fixed = Object.keys(sure).filter((id) => sure[id]);
  const open = view.players.map((p) => p.id).filter((id) => !(id in sure));
  const claims = Object.entries(readLongClaims(view)).filter(([id]) => !(mine && id === me));
  const votes = view.log.flatMap((e) => e.votes ?? []);

  const weigh = (wolves) => {
    let w = 1;
    const truly = {}; // 每個唯一角色有幾個好人自稱
    for (const [id, c] of claims) {
      if (id in role && !(role[id] === c.role) && !wolves.has(id)) continue; // 好人說謊，已經翻牌，沒有資訊
      if (wolves.has(id)) {
        if (UNIQUE.includes(c.role)) w *= c.role === 'seer' ? 0.6 : 0.35;
        for (const [target, value] of Object.entries(c.role === 'seer' ? c.results : {})) {
          w *= wolves.has(target) ? (value === 'wolf' ? 0.1 : 0.5) : (value === 'wolf' ? 0.5 : 0.4);
        }
        continue;
      }
      if (isWolf(c.role)) { w *= 0.02; continue; }
      if (!UNIQUE.includes(c.role)) continue;
      truly[c.role] = (truly[c.role] ?? 0) + 1;
      const real = Object.keys(role).find((x) => role[x] === c.role);
      if (truly[c.role] > 1 || (real && real !== id)) { w *= 0.02; continue; }
      if (c.role === 'seer') for (const [target, value] of Object.entries(c.results)) if (wolves.has(target) !== (value === 'wolf')) w *= 0.001;
    }
    for (const [from, to] of votes) if (wolves.has(from)) w *= wolves.has(to) ? 0.75 : 1.05;
    return w;
  };

  const wolf = Object.fromEntries(view.players.map((p) => [p.id, sure[p.id] ? 1 : 0]));
  let sum = 0;
  const heat = Object.fromEntries(open.map((id) => [id, 0]));
  for (const more of combos(open, Math.max(0, total - fixed.length))) {
    const w = weigh(new Set([...fixed, ...more]));
    sum += w;
    for (const id of more) heat[id] += w;
  }
  if (sum > 0) for (const id of open) wolf[id] = heat[id] / sum;
  return { wolf, claims: Object.fromEntries(claims) };
}

export const voteEntries = (votes) => Object.entries(votes).filter(([, to]) => to && to !== PEACE);
