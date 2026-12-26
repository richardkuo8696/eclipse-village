import { isWolf, teamOf } from './abilities.js';

export const PEACE = 'peace';

// votes：{玩家: 目標或 'peace' 或 null}；finals：{玩家: 最後的角色}
export function countVotes(votes, finals, moon) {
  const tally = {};
  let peace = 0;
  for (const [voter, target] of Object.entries(votes)) {
    const weight = finals[voter] === 'mayor' ? 2 : 1;
    if (target === PEACE) peace += weight;
    else if (target) tally[target] = (tally[target] ?? 0) + weight;
  }
  const tier = (score) => Object.keys(tally).filter((id) => tally[id] === score);
  const scores = [...new Set(Object.values(tally))].sort((a, b) => b - a);
  const top = scores[0] ?? 0;
  let out = [];
  if (top >= 2 && top > peace) {
    out = tier(top);
    if (moon === 'blood' && out.length === 1 && scores[1] >= 2) out.push(...tier(scores[1]));
  }
  const shots = [];
  for (const id of out) {
    const target = votes[id];
    if (finals[id] === 'hunter' && target && target !== PEACE && !out.includes(target)) {
      shots.push({ hunter: id, target });
      out.push(target); // 陣列會繼續走訪，所以連鎖也算得到
    }
  }
  return { tally, peace, out, shots };
}

export function decideWinners(finals, out) {
  const ids = Object.keys(finals);
  const dead = out.map((id) => finals[id]);
  const wolves = ids.some((id) => isWolf(finals[id]));
  const goatOut = dead.includes('scapegoat');
  const minion = ids.some((id) => finals[id] === 'minion');
  const teams = [];
  if (goatOut) teams.push('scapegoat');
  if (wolves) {
    if (dead.some(isWolf)) teams.push('village');
    else if (!goatOut) teams.push('wolf');
  } else if (out.length === 0 || dead.includes('minion')) teams.push('village');
  else if (minion && !goatOut) teams.push('wolf');
  const winners = ids.filter((id) => teams.includes(teamOf(finals[id]))
    && (finals[id] !== 'scapegoat' || out.includes(id)));
  return { teams, winners };
}
