// 遊玩中的短說明。每個畫面回答：現在是什麼階段、要做什麼、剛才發生什麼、為什麼輸贏。
// lineFor 的文字是公開的，旁人看得到，所以只能用每個人都一樣的資訊，不能提到角色。
import { ROLES, TEAMS } from '../shared/roles.js';
import { MOONS } from '../shared/moons.js';

export const STAGE = { lobby: '集合', deal: '看身分', night: '夜晚', dawn: '天亮', day: '討論', vote: '投票', result: '結果' };
const role = (id) => ROLES[id]?.name ?? '';
const isWolf = (id) => ROLES[id]?.team === 'wolf' && id !== 'minion';
const moonLine = (v) => (v.moon && v.moon !== 'calm' && MOONS[v.moon] ? `今晚是${MOONS[v.moon].name}：${MOONS[v.moon].line}` : null);

/** 等人的時候 */
export function lobbyLine(room) {
  const n = room.players.length;
  if (n < 3) return ['人還不夠，最少 3 人', '邀請朋友，或按「加電腦」補人'];
  return room.hostId === room.me ? ['人到齊了就按「開始」', `現在 ${n} 人，最多 12 人`] : ['等房主按開始', '點地上可以到處走走'];
}

/** [要做什麼, 補充說明] */
export function lineFor(v) {
  if (v.phase === 'night') {
    if (v.prompt?.done) return ['選好了，等大家', '每個人都在做自己的事'];
    return v.step.index === v.step.total - 1
      ? ['點一個人，送他一盞燈', '送給你相信的人，不會說是誰送的']
      : ['先按住「我是誰」，再點人', '裡面寫著你現在要做什麼'];
  }
  if (v.phase === 'day') {
    const me = v.players.find((p) => p.id === v.me.id);
    if (me?.silenced) return ['你被噤聲了，先聽大家說', '等一下就能說話'];
    if (v.comms?.audience?.length && v.comms.audience.length < v.players.length) return ['先和同一組的人討論', '另一組聽不到你們說話'];
    return ['一起找出狼人', '點一個人表示懷疑他，可以說謊'];
  }
  if (v.prompt?.done) return ['投好了，還可以改', '等大家投完'];
  return ['點一個人，投他出去', v.moon === 'blood' ? '血月：第二高票也會出局' : '最高票出局，至少要 2 票'];
}

/** 怎麼贏 */
export const goalOf = (id) => (id === 'minion' ? '別讓狼人被投出去，自己出局沒關係' : { wolf: '別讓狼人被投出去', village: '找出狼人，把他投出去', scapegoat: '騙大家把你投出去' }[ROLES[id]?.team]);

/**
 * 這一刻畫面要說什麼。
 * mode card：中央大卡片，看完按 button 才繼續；banner：上方說明，直接點人。
 * lines 是公開文字，每個人都一樣。secret 只有自己能看；同桌玩時要按住才顯示。
 */
export function stepFor(v, { together = false } = {}) {
  const kind = v.step?.kind;
  const news = v.reveals?.findLast?.((r) => r.kind !== 'crow');
  const told = news && news.kind !== 'calm' ? { title: '你看到的', news, lines: [newsLine(news)] } : { title: '沒有新消息', icon: 'calm', lines: [CALM] };
  if (v.phase === 'deal') return { mode: 'card', title: '這一局，你是…', lines: moonLine(v) ? [moonLine(v)] : [], secret: { title: '你怎麼贏', icon: 'star', lines: [goalOf(v.me.role)] }, button: '我記住了' };
  if (v.phase === 'night' && kind === 'open') return { mode: 'card', title: '天黑了', lines: [`大家輪流點人，一共 ${v.step.total} 次`], secret: news && news.kind !== 'calm' ? told : { title: '不用緊張', icon: 'sleep', lines: ['接下來跟著上面的字做就好'] }, button: '開始' };
  if (v.phase === 'night' && kind === 'vision') return { mode: 'card', title: '剛才的結果', lines: [], secret: told, button: '知道了' };
  if (v.phase === 'dawn') {
    const crow = v.reveals?.findLast?.((r) => r.kind === 'crow');
    const lines = [];
    if (crow) lines.push(`月石翻開了：${crow.targets.map((t) => role(crow.roles[t])).join('、')}`);
    const hush = v.players.filter((p) => p.silenced).map((p) => p.name);
    if (hush.length) lines.push(`${hush.join('、')}被噤聲，一開始不能說話`);
    if (v.players.some((p) => p.lanterns > 0)) lines.push('頭上的燈越多，越多人相信他');
    lines.push('有些人的身分可能在夜裡被換過');
    return { mode: 'card', title: '天亮了', lines, secret: told, button: '去討論' };
  }
  const line = lineFor(v);
  const task = v.phase === 'night' && !v.prompt?.done && TASK[v.prompt?.ability];
  if (task && !together) return { mode: 'banner', title: task[1], lines: [task[2]] };
  return { mode: 'banner', title: line[0], lines: [line[1]], secret: task ? { title: task[1], icon: task[0], lines: [task[2]] } : null };
}

/** 私人畫面：這一輪的任務。代號來自引擎的 abilities.js */
export const TASK = {
  see: ['seer', '看穿他', '點一個人，看他的身分'],
  steal: ['thief', '偷他的身分', '他的身分變成你的，你的換給他'],
  swap: ['trickster', '對調兩個人', '這輪和下一輪各點一個人，兩人身分互換'],
  compare: ['alchemist', '比對兩個人', '這輪和下一輪各點一個人，看是不是同一邊'],
  sink: ['drunk', '換一顆月石', '你的身分會變成石頭裡那張，但看不到'],
  hush: ['hushwolf', '讓他閉嘴', '他白天一開始不能說話'],
  peek: ['eye', '偷看月石', '狼人只有你一個，看看哪張沒人拿'],
  crow: ['rooster', '天亮翻開它', '點一顆月石，天亮時大家都會看到'],
  suspect: ['werewolf', '誰是狼？', '憑直覺猜，猜中加 1 分'],
  sniff: ['eye', '誰知道最多？', '猜誰能查出真相，猜中加 1 分'],
  omen: ['sleep', '誰會出局？', '猜誰會被投出去，猜中加 1 分'],
  lantern: ['lantern', '送他一盞燈', '天亮時大家會看到他有幾盞燈'],
};

/** 私人畫面：剛才看到的結果是什麼意思 */
export function newsLine(r) {
  const some = r.targets?.length > 0;
  switch (r.kind) {
    case 'pack': return some ? '他們是你的狼人同伴' : '狼人只有你一個';
    case 'masters': return some ? '他們是狼人，替他們擋懷疑' : '場上沒有狼人';
    case 'partner': return some ? '你們都是守夜人，可以互相相信'.replace('守夜人', role('twins')) : '另一位在月石裡，沒有人拿到';
    case 'see': case 'peek': return '這是他入夜時的身分'.replace('他', r.targets?.[0]?.startsWith('c:') ? '它' : '他');
    case 'steal': return '這是你偷來的，現在你是他了';
    case 'compare': return r.value === 'same' ? '兩個人同一個陣營' : '兩個人不同陣營';
    case 'self': return '這是你天亮時的身分';
    case 'bells': return r.value ? '這麼多人的身分被換過' : '沒有人的身分被換過';
    default: return '沒有新消息，等一下仔細聽別人說';
  }
}
export const CALM = '這很正常，很多人都沒有新消息';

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
  return [`${voted.map((id) => nameOf(`p:${id}`)).join('、')}被投出去了`, shot[0] ?? (r.tally ? `拿到 ${Math.max(...voted.map((id) => r.tally[id] ?? 0))} 票，票數最高` : '票數最高')];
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
