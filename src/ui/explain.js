// 等人和結果畫面的短說明：缺什麼、誰出局、誰和誰換了身分、為什麼輸贏。
// 進行中每一步的說明在 src/guide/steps.js。
import { ROLES, TEAMS } from '../shared/roles.js';
import { MOONS } from '../shared/moons.js';

export const STAGE = { lobby: '集合', deal: '看身分', night: '夜晚', dawn: '天亮', day: '討論', vote: '投票', verdict: '公布', result: '結果' };

const CINE = {
  deal: ['遊戲開始', '先看看你是誰'], night: ['月蝕來了', '夜晚開始，看著自己的畫面'], dawn: ['天亮了', '一起找出狼人'],
  vote: ['開始投票', '選出你懷疑的人'], result: ['揭曉', '大家走向自己投的人'],
};
/** 過場的大字和小字。只用公開的事，所有人看到的一樣 */
export function cineText(name, v) {
  const n = v?.long?.round;
  if (n && name === 'night') return n === 1 ? ['月蝕來了', '第一晚是平安夜'] : [`第${'一二三四五六七八九十'[n - 1] ?? n}夜`, '狼人要咬人了'];
  if (n && name === 'dawn') return ['天亮了', '看看昨晚有沒有人出局'];
  if (n && name === 'result') return ['分出勝負', '看看每個人的身分'];
  return CINE[name];
}
/** 多夜玩法：什麼時候、怎麼出局 */
export const outWhen = ({ round, by }) => (by === 'night' ? `第 ${round} 夜出局` : by === 'vote' ? `第 ${round} 天投出` : `${role('hunter')}帶走`);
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

/**
 * 這一局有哪些角色、各幾個，推理時最重要的公開資訊。只看公開的牌組和已經公布的身分，所有人看到的相同。
 * hidden 是蓋在中間的張數（一夜玩法）；left 是還沒出局的人數（多夜玩法）。
 */
export function deckInfo(v) {
  const count = {};
  for (const id of v.deck) count[id] = (count[id] ?? 0) + 1;
  const gone = v.long ? v.players.filter((p) => p.out) : [];
  const roles = Object.keys(ROLES).filter((id) => count[id]).map((id) => ({ id, n: count[id], out: gone.filter((p) => p.out.role === id).map((p) => p.id) }));
  const wolves = roles.filter((r) => isWolf(r.id)).reduce((n, r) => n + r.n - r.out.length, 0);
  const left = v.long ? v.players.length - gone.length : null;
  const hidden = v.long ? 0 : v.deck.length - v.players.length;
  return { roles, wolves, left, hidden, others: (left ?? v.deck.length) - wolves };
}
/** 說明牌組的兩句話 */
export function deckLines(v) {
  const { wolves, left, hidden } = deckInfo(v);
  if (v.long) return [`還有 ${left} 個人，其中 ${wolves} 個是狼人`, '每個人的身分整局都不會變'];
  return [`一共 ${v.deck.length} 張牌，${v.players.length} 個人各拿 1 張，剩下 ${hidden} 張蓋在中間`, `狼人牌有 ${wolves} 張。有些可能蓋在中間，所以場上的狼人可能比較少`];
}

/** 擊殺演出的兩行字：誰、為什麼。只說公開的事，不說是誰做的 */
export function killLine({ kind, ids }, v, nameOf) {
  const who = ids.map((id) => nameOf(`p:${id}`)).join('、');
  if (kind === 'bite') return [who, '昨晚出局了']; // 是被咬還是被毒不公開
  if (kind === 'shot') return [who, `被${role('hunter')}帶走了`];
  const tally = v?.result?.tally ?? v?.long?.vote?.tally;
  const n = tally && Math.max(...ids.map((id) => tally[id] ?? 0));
  return [who, n ? `拿到 ${n} 票，被大家投出去了` : '被大家投出去了'];
}

/** 結果：為什麼這一邊贏 */
export function whyLine(r, nameOf) {
  const names = (ids) => ids.map((id) => nameOf(`p:${id}`)).join('、');
  const wolves = Object.keys(r.final).filter((id) => isWolf(r.final[id]));
  if (r.history) return r.winners.includes('village') ? `狼人${names(wolves)}都出局了` : `狼人是${names(wolves)}，和其他人一樣多了`;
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

/**
 * 夜晚結算的順序，只列這一局牌組有的角色。內容只看公開的牌組和月相，所有人看到的相同。
 * 順序以 src/engine/game.js 的 openNight、closeTap、openDawn 為準。
 * swap 表示這一步會換身分；moon 是月相自己做的事。
 */
export function nightOrder(deck, moon, long = false) {
  const has = (id) => deck.includes(id);
  if (long) {
    const steps = [
      { roles: ['guard'], text: '保護一個人，狼人咬他也不會出局' },
      { roles: ['werewolf'], text: '第二晚開始，一起咬一個人' },
      { roles: ['seer'], text: '查一個人是好人還是狼人' },
      { roles: ['witch'], text: '最後才用藥。知道誰被咬，可以救他，也可以毒別人' },
    ].filter((s) => s.roles.every(has));
    return { steps, idle: [...new Set(deck)].filter((id) => !steps.some((s) => s.roles.includes(id))) };
  }
  const steps = [];
  const add = (ids, text, more = {}) => { const roles = ids.filter(has); if (roles.length) steps.push({ roles, text, ...more }); };
  const pack = ['werewolf', 'hushwolf', 'minion'].filter(has);
  if (pack.length) steps.push({ roles: pack, text: `認出誰是狼${has('werewolf') ? `。只有一隻狼時，${role('werewolf')}可以偷看一張中間的牌` : ''}` });
  add(['twins'], '認出另一位同伴');
  add(['seer'], '看牌，看到的是還沒換過的身分');
  add(['alchemist'], '比兩個人是否同陣營，比的是還沒換過的身分');
  add(['thief'], '和一個人交換，並看到自己的新身分', { swap: true });
  add(['trickster'], '把另外兩個人對調，不會看到牌', { swap: true });
  add(['drunk'], '和一張中間的牌交換，不知道換到什麼', { swap: true });
  add(['insomniac'], '看自己現在的身分');
  add(['bellringer'], '聽到有幾個人的身分被換過');
  add(['rooster'], '翻開一張中間的牌給大家看');
  if (moon === 'bright') steps.push({ roles: [], moon, text: '翻開一張中間的牌給大家看' });
  if (moon === 'mirror') steps.push({ roles: [], moon, text: '隨機把兩個人對調，沒有人知道是誰', swap: true });
  const acting = new Set(steps.flatMap((s) => s.roles));
  return { steps, idle: [...new Set(deck)].filter((id) => !acting.has(id)) };
}

/** 用這一局的順序舉一個推理的例子 */
export function orderTip(deck, moon, long = false) {
  if (long) return deck.includes('witch') ? `早上沒有人出局，就是有人被救了。早上有兩個人出局，其中一個是${role('witch')}毒的。` : '第一晚沒有人出局。第二晚開始，每晚會少一個人。';
  const early = ['seer', 'thief'].filter((id) => deck.includes(id)).map(role).join('和');
  const last = moon === 'mirror' ? '最後鏡月還會換一次，誰都不能完全確定。' : '';
  if (deck.includes('trickster') && early) return `${role('trickster')}比${early}晚換。${role('trickster')}說換了誰，${early}先前看到的就可能變了。${last}`;
  if (deck.includes('thief')) return `${deck.includes('seer') ? `${role('seer')}看完牌，` : ''}${role('thief')}才換牌。被${role('thief')}換過的人，身分就和一開始不同了。${last}`;
  return `越後面換的越算數，前面看到的可能已經變了。${last}`;
}
