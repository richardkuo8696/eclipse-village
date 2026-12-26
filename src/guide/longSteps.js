// 多夜玩法（狼人殺）每個時段的說明。格式和 steps.js 相同，介面照著畫。
//
// title、lines 是公開文字：場上的人看到的都一樣。出局是公開的，所以出局的人可以看到不同的字。
// 橫幅只畫得下 secret 的標題和第一行，最重要的話都放在這兩處。
import { ROLES } from '../shared/roles.js';

const LONG_GOAL = {
  village: '把狼人全部找出來，你就贏',
  wolf: '活到狼人和其他人一樣多，你就贏',
};
const GUESS = '最後猜得最準的人多一分';

const roleName = (id) => ROLES[id]?.name ?? '';
const join = (names) => names.join('、');
const slot = (id) => `p:${id}`;
const isWolf = (id) => ROLES[id]?.team === 'wolf';
const secretOf = ([title, ...lines]) => ({ title, lines });
const namer = (v) => (t) => {
  const id = t?.startsWith('p:') ? t.slice(2) : t;
  return id === v.me.id ? '你' : v.players.find((p) => p.id === id)?.name ?? '';
};
const roleOf = (v, id) => v.players.find((p) => p.id === id)?.out?.role;
const living = (v) => v.players.filter((p) => !p.out);

export const longGoal = (role) => LONG_GOAL[ROLES[role].team];

// ---- 夜晚 ----

/** 點選前：[做什麼, 最重要的補充]。都是秘密 */
function task(v) {
  const { ability, victim, heal, poison, mates = {} } = v.prompt;
  const name = namer(v);
  switch (ability) {
    case 'see': return ['點一個人，看他是好人還是狼人', '結果只有你知道'];
    case 'suspect': return ['猜猜看，誰是狼人？點他', GUESS];
    case 'sniff': return [`猜猜看，誰是${roleName('seer')}？點他`, `${roleName('seer')}會查出狼人。第一晚還不能咬人`];
    case 'omen': return ['猜猜看，下次誰會被投出去？點他', GUESS];
    case 'bite': {
      const picked = Object.entries(mates).map(([id, t]) => `${name(id)}點了${name(t)}`);
      const pack = living(v).some((p) => p.id !== v.me.id && isWolf(p.known));
      return ['點一個人，咬他出局', picked.length ? `你的同伴${join(picked)}` : pack ? '和同伴點同一個人，最多人點的會被咬' : '天亮時他就會出局'];
    }
    case 'guard': return ['點一個人，今晚保護他', '狼人咬他，他也不會出局。下一晚要換別人'];
    case 'potion':
      if (heal && poison) return [`點${name(victim)}是救他，點別人是毒那個人`, `${name(victim)}被狼人咬了。一晚只能用一瓶，都不用就按「跳過」`];
      if (heal) return [`點${name(victim)}就能救他`, `${name(victim)}被狼人咬了。不想救就按「跳過」`];
      return ['點誰就是毒誰，他會出局', victim === slot(v.me.id) ? '你被狼人咬了，但不能救自己。不用毒藥就按「跳過」' : '毒藥只有一瓶，不能反悔。不用就按「跳過」'];
    default: return null;
  }
}

/** 一則揭示變成一句話 */
export function longNews(r, v) {
  const [t] = r.targets ?? [];
  const who = namer(v)(t);
  switch (r.kind) {
    case 'pack': return r.targets.length ? [`${join(r.targets.map(namer(v)))}也是狼人`, '你們同一隊，互相掩護'] : ['狼人只有你一個', '沒有同伴，小心別被發現'];
    case 'see': return r.value === 'wolf' ? [`${who}是狼人`, '天亮後告訴大家，把他投出去'] : [`${who}是好人`, '記住他，天亮後可以告訴大家'];
    case 'bite': return [`狼人咬了${who}`, '天亮就知道他有沒有被救'];
    case 'victim': return [`${who}被狼人咬了`, t === slot(v.me.id) ? '你不能用解藥救自己' : '接下來可以決定要不要救他'];
    case 'potion': return r.value === 'heal' ? [`你救了${who}`, '狼人咬的傷治好了，解藥用完了'] : [`你毒了${who}`, '天亮時他會出局，毒藥用完了'];
    default: return null;
  }
}

/** 沒有情報時，說清楚剛才點的那一下做了什麼 */
function afterPick(v) {
  const { did, picked } = v.prompt;
  const who = namer(v)(picked?.[0]);
  if (!did) return v.me.out ? ['其他人點完了', '出局的人每晚只猜一次'] : ['沒有新的線索'];
  if (did === 'potion') return ['你沒有用藥', '沒用的藥會留著'];
  if (!who) return ['你這次沒有選人'];
  switch (did) {
    case 'guard': return [`你今晚保護${who}`, '狼人咬他，他也不會出局'];
    case 'suspect': return [`你猜${who}是狼人`, '他出局或最後揭曉時就知道對不對'];
    case 'sniff': return [`你猜${who}是${roleName('seer')}`, '他出局或最後揭曉時就知道對不對'];
    case 'omen': return [`你猜${who}會被投出去`, '投票後就知道對不對'];
    default: return ['沒有新的線索'];
  }
}

/** 整局知道的事，放在「我是誰」裡隨時回來看 */
export function longKnown(v) {
  return (v.reveals ?? []).flatMap((r) => {
    const news = longNews(r, v);
    if (!news) return [];
    return [r.kind === 'pack' ? news[0] : `第 ${r.round} 夜，${news[0]}`];
  });
}

// ---- 白天 ----

/** 給自己看的建議：知道什麼、該怎麼做 */
function advice(v) {
  const mates = living(v).filter((p) => p.id !== v.me.id && isWolf(p.known)).map((p) => p.name);
  if (v.me.team === 'wolf') return ['假裝你是好人，讓大家懷疑別人', ...(mates.length ? [`${join(mates)}是你的同伴`] : [])];
  const side = (value) => living(v).filter((p) => p.side === value).map((p) => p.name);
  const wolves = side('wolf'), good = side('good');
  if (wolves.length) return [`你查到${join(wolves)}是狼人`, '告訴大家，再一起投他出去'];
  if (good.length) return [`你查到${join(good)}是好人`, '狼人還藏在其他人裡'];
  const saved = v.reveals.findLast((r) => r.kind === 'potion' && r.value === 'heal');
  if (saved && living(v).some((p) => slot(p.id) === saved.targets[0])) return [`${namer(v)(saved.targets[0])}被狼人咬過，是你救的`, '他一定不是狼人'];
  return ['你沒有線索，聽聽誰的話對不上'];
}

/** 投票時給自己看的一句：該投誰、別投誰 */
function voteTip(v) {
  const names = (test) => living(v).filter((p) => p.id !== v.me.id && test(p)).map((p) => p.name);
  const known = names((p) => isWolf(p.known));
  if (!known.length) return [longGoal(v.me.role)];
  return v.me.team === 'wolf' ? [`${join(known)}是你的同伴`, '別投自己人'] : [`你查到${join(known)}是狼人`, '投給他'];
}

/** 剩下幾人、幾隻狼。出局的人身分都公開，所以這是大家都算得出來的事 */
function count(v) {
  const alive = living(v).length;
  const wolves = v.deck.filter(isWolf).length - v.players.filter((p) => p.out && isWolf(p.out.role)).length;
  return { alive, wolves, over: !wolves || wolves * 2 >= alive };
}

/** 停下來看的卡片裡，給自己看的那一段。每個人都有，同桌時才不會有人的卡片不一樣 */
function reminder(v) {
  const { me } = v;
  if (!me.out) return [`你是${roleName(me.role)}`, longGoal(me.role)];
  if (!v.long.news.includes(me.id)) return ['你出局了', '現在看得到每個人的身分，可以繼續看'];
  const shoot = me.role === 'hunter' && !v.step;
  return ['你出局了', ...(shoot ? [me.out.by === 'vote' ? '等一下可以帶走一個人' : '如果不是被毒的，等一下可以帶走一個人'] : ['還可以繼續看，和出局的人打字']), '你這一邊贏了，你也算贏'];
}

/** 公布誰出局：天亮、投票結果、獵人開槍後共用 */
function obituary(v, title, lines, next, secret = reminder(v)) {
  const { news } = v.long;
  const { alive, wolves, over } = count(v);
  const mayShoot = !v.step && news.some((id) => roleOf(v, id) === 'hunter'); // 接下來可能是獵人開槍，也可能不是
  const ended = over && !(news.some((id) => roleOf(v, id) === 'hunter') && !v.step);
  return [title, [
    ...lines,
    ...news.map((id) => `${namer(v)(slot(id))}是${roleName(roleOf(v, id))}`),
    ended ? '勝負已經分出來了' : `還有 ${alive} 個人，其中 ${wolves} 個是狼人`,
  ], secretOf(secret), ended ? '看結局' : mayShoot ? '繼續' : next];
}

/** 同桌、遠端、自己玩共用。見 steps.js 的 stepFor */
export function longStep(v, { solo = false, say = null } = {}) {
  const { round, news } = v.long;
  const name = namer(v);
  const ghost = !!v.me.out;
  const kind = v.step?.kind ?? '';
  const key = `${round}:${v.phase}:${v.step?.index ?? 0}:${kind}`;
  const make = (mode, big) => (title, lines, secret = null, button = null) => ({ mode, key, headline: big, title, lines, secret, button });
  const card = make('card', 'public'), mine = make('card', 'secret');
  const banner = make('banner', 'public'), own = make('banner', 'secret');
  const wait = solo ? '馬上繼續' : '等其他人選完';

  if (v.phase === 'deal') return mine('這是你的身分', ['別讓別人知道'], { role: v.me.role, title: `你是${roleName(v.me.role)}`, team: `${v.me.team === 'wolf' ? '狼人' : '村民'}這一邊`, lines: [ROLES[v.me.role].line, longGoal(v.me.role)] }, '我知道了');

  if (v.phase === 'night' && kind === 'open') {
    const pack = v.reveals.map((r) => longNews(r, v)).find(Boolean);
    return card('天黑了', ['第一晚是平安夜，沒有人會出局', `每個人點 ${v.step.total} 次。你點誰，別人不會知道`], secretOf(pack ?? [`你是${roleName(v.me.role)}`, ROLES[v.me.role].line]), '開始點');
  }
  if (v.phase === 'night' && kind === 'tap') {
    if (v.prompt.ability === 'look') return banner('等大家點完', ['你出局了，這次不用點']);
    if (v.prompt.done) return banner('選好了', [wait]);
    return own(ghost ? '你出局了，還可以猜' : v.step.total > 1 ? `第 ${v.step.index + 1} 次，點一個光圈` : '點一個光圈', [], secretOf(task(v)));
  }
  if (v.phase === 'night') {
    const r = ghost ? null : v.reveals.findLast((x) => x.round === round && x.step === v.step.index + 1);
    return mine('剛才的結果', [], secretOf((r && longNews(r, v)) ?? afterPick(v)), v.step.index + 1 < v.step.total ? '下一次' : '天亮');
  }
  if (kind === 'shot') {
    const by = name(slot(v.step.by));
    if (v.step.by !== v.me.id) return banner(`${by}是${roleName('hunter')}`, ['他正在選要帶走誰']);
    return v.prompt.done ? banner('選好了', ['馬上公布']) : banner('點一個人，帶他一起出局', ['不想帶走人就按「跳過」']);
  }
  const next = v.phase === 'dawn' ? '開始討論' : '進入夜晚';
  if (kind === 'after') return card(...obituary(v, news.length ? `${join(news.map((id) => name(slot(id))))}被帶走了` : `${roleName('hunter')}沒有帶走人`, [], next));
  if (v.phase === 'dawn') {
    const known = v.reveals.filter((r) => r.round === round).map((r) => longNews(r, v)?.[0]).filter(Boolean);
    const secret = !ghost && known.length ? ['你昨晚知道的事', ...known] : reminder(v);
    if (news.length) return card(...obituary(v, `昨晚${join(news.map((id) => name(slot(id))))}出局了`, [], next, secret));
    return card(...obituary(v, '昨晚沒有人出局', round === 1 ? ['第一晚是平安夜。接下來一起找出狼人，有人會說謊'] : [], next, secret));
  }
  if (v.phase === 'verdict') {
    if (news.length) return card(...obituary(v, `${name(slot(news[0]))}被投出去了`, [], next));
    const { tally, peace } = v.long.vote;
    const top = Math.max(0, ...Object.values(tally));
    return card(...obituary(v, '今天沒有人出局', [!top ? '沒有人被投票' : peace >= top ? '很多人選擇不投人' : '最高票有好幾個人，票數一樣'], next));
  }
  if (v.phase === 'day') {
    if (ghost) return banner('你出局了，看大家討論', ['你打的字，只有出局的人看得到'], { title: '', lines: ['你看得到每個人的身分'] });
    return { ...banner('討論：誰是狼人？', [say ? '按「告訴大家」說出你的身分' : '聽聽大家的話。想好了就按「去投票」'], { title: '', lines: advice(v) }), say };
  }
  if (v.phase === 'vote') {
    if (ghost) return banner('大家正在投票', ['你出局了，這次只能看']);
    const pick = v.prompt.done && v.prompt.picked?.[0];
    if (pick) return banner(pick === 'peace' ? '你選了不投人' : `你投了${name(pick)}`, [solo ? '馬上公布' : '等其他人投完。想改就點別人']);
    return banner('投票：點一個人', ['票最多的人出局。票數一樣就沒有人出局'], secretOf(voteTip(v)));
  }
  return null;
}
