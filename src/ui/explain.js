// 等人和結果畫面的短說明：缺什麼、誰出局、誰和誰換了身分、為什麼輸贏。
// 進行中每一步的說明在 src/guide/steps.js。
import { ROLES, TEAMS } from '../shared/roles.js';
import { MOONS } from '../shared/moons.js';

export const STAGE = { lobby: '集合', deal: '看身分', night: '夜晚', dawn: '天亮', day: '討論', vote: '投票', result: '結果' };
const role = (id) => ROLES[id]?.name ?? '';
const isWolf = (id) => ROLES[id]?.team === 'wolf' && id !== 'minion';

/** 等人的時候 */
export function lobbyLine(room) {
  const n = room.players.length;
  if (n < 3) return ['人還不夠，最少 3 人', room.hostId === room.me ? '邀請朋友，或按「加電腦」補人' : '邀請朋友，或請房主加電腦'];
  return room.hostId === room.me ? ['人到齊了就按「開始」', `現在 ${n} 人，最多 12 人`] : ['等房主按開始', '人到齊就會開始'];
}

/** 結果：某一次交換。by 是動手的人，'moon' 是鏡月 */
export function swapLine(s, nameOf, initial) {
  const a = nameOf(s.a); const b = nameOf(s.b);
  if (s.by === 'moon') return `${MOONS.mirror.name}把${a}和${b}的身分對調`;
  const who = nameOf(`p:${s.by}`); const as = role(initial?.[s.by]);
  if (s.a.replace(/^p:/, '') === s.by) return `${as}${who}和${b}交換身分`;
  return `${as}${who}把${a}和${b}對調`;
}

/** 結果：出局的人 */
export function outLine(r, nameOf) {
  if (!r.out.length) return ['沒有人出局', '票數不夠，或大家選擇不投人'];
  const shot = (r.shots ?? []).map((s) => `${role('hunter')}${nameOf(`p:${s.hunter}`)}出局時帶走了${nameOf(`p:${s.target}`)}`);
  const voted = r.out.filter((id) => !(r.shots ?? []).some((s) => s.target === id));
  return [`${voted.map((id) => nameOf(`p:${id}`)).join('、')}被投出去了`, shot[0] ?? (voted.length > 1 ? '同票，一起出局' : null) ?? (r.tally ? `拿到 ${Math.max(...voted.map((id) => r.tally[id] ?? 0))} 票，票數最高` : '票數最高')];
}

/** 結果：為什麼這一邊贏 */
export function whyLine(r, nameOf) {
  const names = (ids) => ids.map((id) => nameOf(`p:${id}`)).join('、');
  const wolves = Object.keys(r.final).filter((id) => isWolf(r.final[id]));
  const caught = r.out.filter((id) => isWolf(r.final[id]));
  const goats = r.out.filter((id) => r.final[id] === 'scapegoat');
  const out = [];
  if (goats.length) out.push(`${names(goats)}是${role('scapegoat')}，被投出去就算贏`);
  if (caught.length) out.push(`${names(caught)}是狼人，被抓到了`);
  else if (!goats.length && wolves.length) out.push(`狼人是${names(wolves)}，沒有被抓到`);
  else if (!goats.length && r.winners.includes('wolf')) out.push(`沒有狼人，但${role('minion')}騙到大家了`);
  else if (!goats.length && !r.out.length) out.push('沒有人是狼人，也沒有投錯好人');
  else if (!goats.length && r.winners.includes('village')) out.push(`沒有狼人，${role('minion')}被抓到了`);
  else if (!goats.length) out.push('沒有人是狼人，卻投錯了好人');
  return out.join('。');
}

/** 結果：我自己 */
export function mineLine(r, id) {
  const now = r.final[id]; const was = r.initial?.[id];
  const won = r.winnerIds ? r.winnerIds.includes(id) : r.winners.includes(ROLES[now]?.team);
  const side = ROLES[now]?.team === 'scapegoat' ? '自己一邊' : `${TEAMS[ROLES[now]?.team]?.name}這邊`;
  return `${was && was !== now ? `你從${role(was)}被換成${role(now)}` : `你是${role(now)}`}，${side}，${won ? '你贏了' : '你輸了'}`;
}
