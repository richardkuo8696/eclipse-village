// 現在要做什麼、為什麼、點哪裡。純文字，不碰畫面，介面照著畫。
//
// title、lines 是公開文字：每個角色都一樣，旁人看到也猜不出身分。
// secret 是只給自己看的：自己玩或遠端時直接顯示；同桌（together）時按住才顯示。
import { ROLES, TEAMS } from '../shared/roles.js';
import { MOONS } from '../shared/moons.js';
import { claimText } from '../engine/speech.js';
import { longGoal, longKnown, longNews, longStep } from './longSteps.js';

const GOAL = {
  village: '把狼人投出去，你就贏',
  wolf: '別讓狼人被投出去，你就贏',
  scapegoat: '讓大家把你投出去，你就贏',
};
const GUESS = '猜對多一分，猜錯沒關係';

/** 夜晚點選：[做什麼, 為什麼]。count 是第幾次點（0 起算） */
const TASK = {
  see: () => ['點一個人，偷看他是誰', '也可以點中間發亮的月石，看兩張沒人拿的牌'],
  steal: () => ['點一個人，和他交換身分', '換到什麼，你就變成什麼'],
  swap: (n) => (n ? ['再點第二個人', '這兩個人的身分會互換'] : ['點第一個人', '等一下他會和另一個人互換身分']),
  compare: (n) => (n ? ['再點第二個人', '你會知道他們是不是同一邊'] : ['點第一個人', '等一下比比看，兩個人是不是同一邊']),
  sink: () => ['點中間一顆月石，換掉你的身分', '月石是沒人拿的牌，換到什麼你看不到'],
  hush: () => ['點一個人，讓他閉嘴', '天亮後他有一段時間不能說話'],
  peek: () => ['點中間一顆月石，偷看它', '只有你一隻狼。知道哪張牌沒人拿，比較好說謊'],
  crow: () => ['點中間一顆月石', '天亮時它會翻開，大家都看得到'],
  suspect: () => ['猜猜看，誰是狼人？點他', GUESS],
  sniff: () => ['猜猜看，誰查到最多線索？點他', GUESS],
  omen: () => ['猜猜看，誰會被投出去？點他', GUESS],
  lantern: () => ['點一個你相信的人，送他一盞燈', '天亮時大家會看到每個人收到幾盞，但不知道誰送的'],
};

const namer = (v) => (t) => (t?.startsWith('c:') ? `第 ${+t.slice(2) + 1} 顆月石` : v.players.find((p) => `p:${p.id}` === t || p.id === t)?.name ?? '');
const roleName = (id) => ROLES[id]?.name ?? '';
const list = (names) => names.join('、');

/** 身分卡：開局和「我是誰」共用 */
export function identity(v) {
  const { role } = v.me;
  const swapped = v.me.initial && v.me.initial !== role;
  return {
    role,
    title: `${swapped ? '你現在是' : '你是'}${roleName(role)}`,
    team: role === 'scapegoat' ? '自己一邊' : `${TEAMS[ROLES[role].team].name}這一邊`,
    lines: [ROLES[role].line, v.long ? longGoal(role) : GOAL[ROLES[role].team]],
  };
}

/** 一則夜晚情報變成一句話 */
export function newsLine(r, v) {
  if (v.long) return longNews(r, v);
  const name = namer(v);
  const t = r.targets ?? [];
  const names = list(t.map(name));
  const role = (x) => roleName(r.roles?.[x] ?? r.role);
  const each = () => t.map((x) => `${name(x)}是${role(x)}`);
  switch (r.kind) {
    case 'pack': return t.length ? [`${names}也是狼人`, '你們同一隊，互相掩護'] : ['狼人只有你一個', '沒有同伴，小心別被發現'];
    case 'masters': return t.length ? [`${names}是狼人`, '狼人不知道你是誰。幫狼人躲過投票'] : ['沒有人是狼人', '別讓大家發現，騙他們投錯人'];
    case 'partner': return t.length ? [`${names}也是${roleName('twins')}`, '你們都是好人，可以互相作證'] : [`沒有別的${roleName('twins')}`, '另一張牌沒人拿到'];
    case 'see':
    case 'peek': return t.some((x) => x.startsWith('c:')) ? [...each(), '月石上的牌沒有人拿到'] : [...each(), '記住他，天亮後可以告訴大家'];
    case 'steal': return [`你變成${role(t[0])}了`, `${names}拿走了你原本的身分`];
    case 'compare': return [`${names}${r.value === 'same' ? '是同一邊' : '不同邊'}`, r.value === 'same' ? '兩個都是好人，或兩個都是狼' : '其中一個不是好人'];
    case 'self': return v.me.initial && r.role !== v.me.initial ? [`你被換成${roleName(r.role)}了`, '有人在夜裡動過你的牌'] : [`你還是${roleName(r.role)}`, '沒有人換走你的身分'];
    case 'bells': return r.value ? [`有 ${r.value} 個人的身分被換過`, '但不知道是誰'] : ['沒有人的身分被換過'];
    default: return null;
  }
}

/** 沒有查到東西時，說清楚剛才點的那一下做了什麼 */
function afterPick(ability, target, n, v) {
  if (!target) return ability === 'sink' ? ['你的身分換掉了', '換到什麼，連你自己都不知道'] : ['你這次沒有選人'];
  const name = namer(v)(target);
  switch (ability) {
    case 'sink': return [`你和${name}換了身分`, '換到什麼，連你自己都不知道'];
    case 'swap': return n ? ['這兩個人的身分互換了', '他們自己不知道'] : [`第一個是${name}`, '接著再選一個人'];
    case 'compare': return [`第一個是${name}`, '接著再選一個人'];
    case 'hush': return [`天亮後，${name}先不能說話`];
    case 'crow': return [`天亮時，${name}會翻開`];
    case 'suspect': return [`你猜${name}是狼人`, '最後揭曉時就知道對不對'];
    case 'sniff': return [`你猜${name}查到最多線索`, '最後揭曉時就知道對不對'];
    case 'omen': return [`你猜${name}會被投出去`, '投票後就知道對不對'];
    case 'lantern': return [`你送了${name}一盞燈`, '天亮時大家會看到誰收到幾盞'];
    default: return ['沒有新的線索'];
  }
}

/** 整局知道的事，放在「我是誰」裡隨時回來看 */
export function knownLines(v) {
  if (v.long) return longKnown(v);
  return (v.reveals ?? []).filter((r) => r.kind !== 'crow').map((r) => newsLine(r, v)?.filter((_, i, a) => a.length === 1 || i < a.length - 1)).filter(Boolean).flat();
}

/**
 * 白天一鍵發言。好人說實話；狼人和皮匠不能說實話，改成假裝好人。
 * 回傳 { text, action, bluff }，已經說過就是 null（多夜玩法每天可以說一次）。action 直接交給引擎。
 */
export function suggestFor(v) {
  if (v.phase !== 'day' || !v.comms?.canText || !v.me.truth) return null;
  if (v.long ? v.me.told : v.log.some((l) => l.kind === 'claim' && l.from === v.me.id)) return null;
  const bluff = ROLES[v.me.role].team !== 'village';
  const mask = ['villager', 'hunter', 'mayor'].find((id) => v.deck.includes(id)) ?? v.deck.find((id) => ROLES[id].team === 'village');
  const action = bluff ? { type: 'claim', role: mask } : { ...v.me.truth, type: 'claim' };
  return { text: claimText(action, v.players), action, bluff };
}

/** 白天給自己看的建議：知道什麼、該怎麼做 */
function advice(v) {
  const { team } = ROLES[v.me.role];
  if (team === 'wolf') return ['假裝你是好人，讓大家懷疑別人'];
  if (team === 'scapegoat') return ['故意讓大家懷疑你，被投出去就贏'];
  const seen = v.reveals.filter((r) => ['see', 'steal'].includes(r.kind));
  const wolf = seen.find((r) => r.kind === 'see' && r.targets.some((t) => t.startsWith('p:') && ['werewolf', 'hushwolf'].includes(r.roles?.[t])));
  if (wolf) return [`你昨晚看到：${namer(v)(wolf.targets[0])}是狼人`, '告訴大家，再一起把他投出去'];
  const known = knownLines(v);
  return known.length ? [`你昨晚知道：${known.at(-1)}`, '狼人還藏在其他人裡'] : ['你沒有線索，聽聽誰的話對不上'];
}

const secretOf = ([title, ...lines], extra = {}) => ({ title, lines, ...extra });

/**
 * @param last  不傳也可以，引擎的 prompt.did 會說明剛才做了什麼。{ ability, target, beat }：這位玩家在這一拍選了誰。可用 trackPick 取得
 * 回傳 { mode, key, headline, title, lines, secret, button }，白天另有 say（見 suggestFor）。
 * headline 是 'secret' 或 'public'：直接顯示時哪一句用最大的字。
 * mode card：停下來看，按 button 才往下。mode banner：不擋畫面，直接操作。
 */
export function stepFor(v, { solo = false, last = null } = {}) {
  if (v.long) return longStep(v, { solo, say: suggestFor(v) });
  const key = `${v.phase}:${v.step?.index ?? 0}:${v.step?.kind ?? ''}`;
  // 單人和遠端時，哪一句該用最大的字：這幾段最重要的是 secret
  const big = v.phase === 'deal' || (v.phase === 'night' && v.step.kind !== 'open' && !(v.step.kind === 'tap' && v.prompt?.done)) ? 'secret' : 'public';
  const card = (title, lines, secret, button = '繼續') => ({ mode: 'card', key, headline: big, title, lines, secret, button });
  const banner = (title, lines, secret = null) => ({ mode: 'banner', key, headline: big, title, lines, secret, button: null });
  const more = v.step ? v.step.total - v.step.index : 0;

  if (v.phase === 'deal') return card('這是你的身分', ['別讓別人知道'], identity(v), '我知道了');

  if (v.phase === 'night' && v.step.kind === 'open') {
    const news = v.reveals?.map((r) => newsLine(r, v)).find(Boolean);
    return card('天黑了', [`今晚每個人要點 ${v.step.total} 次`, '你點誰，別人不會知道'], secretOf(news ?? [identity(v).title, ROLES[v.me.role].line]), '開始點');
  }
  if (v.phase === 'night' && v.step.kind === 'tap') {
    if (v.prompt?.done) return banner('選好了', [solo ? '馬上看結果' : '等其他人選完']);
    const task = TASK[v.prompt?.ability]?.(v.step.index);
    return banner(v.step.total > 1 ? `第 ${v.step.index + 1} 次，點一個光圈` : '點一個光圈', [], task && secretOf(task));
  }
  if (v.phase === 'night') {
    const r = v.reveals?.findLast((x) => x.step === v.step.index + 1 && x.kind !== 'crow');
    const news = r && newsLine(r, v);
    const own = v.prompt?.did ? { ability: v.prompt.did, target: v.prompt.picked?.[0] } : last?.beat === v.step.index ? last : {};
    return card('剛才的結果', [], secretOf(news ?? afterPick(own.ability, own.target, v.step.index, v), news ? { targets: r.targets, roles: r.roles } : {}), more > 1 ? '下一次' : '天亮');
  }
  if (v.phase === 'dawn') {
    const muted = v.players.filter((p) => p.silenced).map((p) => p.name);
    const open = v.pool.filter((c) => c.open).map((c) => `${namer(v)(c.target)}翻開了：${roleName(c.known)}`);
    const lamps = v.players.filter((p) => p.lanterns).map((p) => `${p.name} ${p.lanterns} 盞`);
    const moon = v.moon && v.moon !== 'calm' ? [`今晚是${MOONS[v.moon].name}：${MOONS[v.moon].line}`] : [];
    const r = v.reveals?.findLast((x) => x.kind === 'self' || x.kind === 'bells');
    const known = knownLines(v);
    return card('天亮了', [
      ...moon, ...open,
      ...(muted.length ? [`${list(muted)}先不能說話`] : []),
      ...(lamps.length ? [`收到的燈：${list(lamps)}`] : []),
      '接下來一起找出狼人。有人會說謊',
    ], secretOf(r ? newsLine(r, v) : known.length ? ['你昨晚知道的事', ...known] : ['你昨晚沒有查到線索', '聽聽看誰的話怪怪的']), '開始討論');
  }
  if (v.phase === 'day') {
    const say = suggestFor(v);
    const muted = !v.comms?.canText;
    return {
      ...banner('討論：誰是狼人？', [
        muted ? '你暫時不能說話，先聽別人說' : say ? '按「告訴大家」說出你的身分' : '聽聽大家的話。想好了就按「去投票」',
      ], { title: '', lines: advice(v) }),
      say,
    };
  }
  if (v.phase === 'vote') {
    const mine = v.prompt?.done && v.prompt.picked?.[0];
    if (mine) return banner(mine === 'peace' ? '你選了不投人' : `你投了${namer(v)(mine)}`, [solo ? '馬上揭曉' : '等其他人投完。想改就點別人']);
    return banner('投票：點一個人', ['票最多的人出局'], secretOf([GOAL[v.me.team]]));
  }
  return null;
}

/** 記住這位玩家這一拍選了誰。每次 view 更新時呼叫，回傳值再傳回來 */
export function trackPick(v, last = null) {
  if (v?.phase !== 'night') return null;
  if (v.step.kind !== 'tap') return last;
  return { ability: v.prompt?.ability, target: v.prompt?.picked?.[0] ?? null, beat: v.step.index };
}
