// 把宣稱變成一句話，也把真人打的字粗略讀成電腦玩家看得懂的宣稱。
import { ROLES } from '../shared/roles.js';
import { teamOf } from './abilities.js';

const POOL_NAMES = ['第一顆月石', '第二顆月石', '第三顆月石'];

export function nameOf(target, players) {
  if (target.startsWith('c:')) return POOL_NAMES[Number(target.slice(2))];
  return players.find((p) => `p:${p.id}` === target)?.name ?? '某人';
}

export function claimText({ role, targets = [], result }, players) {
  const me = `我是${ROLES[role].name}`;
  const names = targets.map((t) => nameOf(t, players));
  const seen = Array.isArray(result) ? result : [result];
  const roleNames = seen.map((r) => ROLES[r]?.name);
  const known = roleNames.length > 0 && roleNames.every(Boolean);
  switch (role) {
    case 'seer':
      if (names.length && (result === 'wolf' || result === 'good')) return `${me}，${names[0]}是${result === 'wolf' ? ROLES.werewolf.name : '好人'}。`;
      if (names.length && known) return `${me}，${names.map((n, i) => `${n}是${roleNames[i] ?? roleNames[0]}`).join('，')}。`;
      break;
    case 'witch':
      if (names.length && result === 'heal') return `${me}，昨晚我救了${names[0]}。`;
      if (names.length && result === 'poison') return `${me}，昨晚我毒了${names[0]}。`;
      break;
    case 'guard':
      if (names.length) return `${me}，昨晚我守了${names[0]}。`;
      break;
    case 'thief':
      if (names.length && known) return `${me}，我偷了${names[0]}，拿到${roleNames[0]}。`;
      if (names.length) return `${me}，我偷了${names[0]}。`;
      break;
    case 'trickster':
      if (names.length === 2) return `${me}，我對調了${names[0]}和${names[1]}。`;
      break;
    case 'drunk':
      if (names.length) return `${me}，我換了${names[0]}，不知道現在是誰。`;
      break;
    case 'alchemist':
      if (names.length === 2 && result) return `${me}，${names[0]}和${names[1]}${result === 'same' ? '是同一邊' : '不同邊'}。`;
      break;
    case 'insomniac':
      if (known) return seen[0] === 'insomniac' ? `${me}，天亮前還是我自己。` : `我原本是${ROLES[role].name}，醒來變成${roleNames[0]}。`;
      break;
    case 'bellringer':
      if (Number.isInteger(result)) return result === 0 ? `${me}，昨晚沒有人被換過。` : `${me}，昨晚有${result}個人被換過。`;
      break;
    case 'twins':
      if (names.length) return `${me}，${names[0]}是我的另一半。`;
      return `${me}，另一半不在場上。`;
    case 'rooster':
      if (names.length) return `${me}，${names[0]}是我揭開的。`;
      break;
    default:
  }
  return `${me}。`;
}

const byLength = (list) => [...list].sort((a, b) => b.name.length - a.name.length);
// 名稱可由房主自訂，所以每次都重新讀，不能存成常數
const roleWords = () => byLength([
  ...Object.entries(ROLES).map(([id, r]) => ({ id, name: r.name })),
  { id: 'werewolf', name: '狼' },
]);

function findPlayers(text, players, selfId) {
  const found = [];
  for (const p of byLength(players)) {
    const at = p.name ? text.indexOf(p.name) : -1;
    if (at >= 0 && p.id !== selfId) found.push({ at, id: p.id });
  }
  for (const m of text.matchAll(/(\d{1,2})\s*號/g)) {
    const p = players[Number(m[1]) - 1];
    if (p && p.id !== selfId && !found.some((f) => f.id === p.id)) found.push({ at: m.index, id: p.id });
  }
  return found.sort((a, b) => a.at - b.at).map((f) => f.id);
}

function findRole(text) {
  return roleWords().find((r) => text.includes(r.name))?.id ?? null;
}

// 回傳 { claim, accuse, trust, asked, topic }，看不懂的部分留空。
// topic 是問題的內容：'self' 問身分或昨晚的事，'suspect' 問懷疑誰
const isJustName = (part, player) => part.trim() === player.name || /^\d{1,2}\s*號$/.test(part.trim());

export function readText(text, players, selfId) {
  const out = { claim: null, accuse: null, trust: null, asked: [], topic: null };
  let called = []; // 「阿柴，你是誰？」先叫名字，下一句才是內容
  for (const part of text.split(/[，。,.!！；;\n]+/)) {
    const question = /[?？嗎呢]/.test(part);
    const named = findPlayers(part, players, selfId);
    if (!question && named.length === 1 && isJustName(part, players.find((p) => p.id === named[0]))) {
      called = named;
      continue;
    }
    const who = named.length ? named : called;
    called = [];
    if (question) {
      if (/覺得|懷疑|認為/.test(part)) out.topic = 'suspect';
      else if (/身分|身份|角色|你是|是誰|昨晚|看到/.test(part)) out.topic = 'self';
      out.asked.push(...who);
      continue;
    }
    const role = findRole(part);
    const denies = /不是|不可能是|沒有/.test(part);
    if (/^我(就|才|真的)?是/.test(part.trim()) && role && !named.length) out.claim = role;
    else if (who.length === 1) {
      const wolfish = role && teamOf(role) === 'wolf';
      if ((wolfish && denies) || (!denies && /好人|相信|信任/.test(part)) || (role && !wolfish && !denies)) out.trust = who[0];
      else if ((wolfish && !denies) || /懷疑|可疑|投|說謊|騙/.test(part)) out.accuse = who[0];
    }
  }
  return out;
}

const LINES = {
  accuse: ['我覺得{x}怪怪的。', '{x}，你在緊張什麼？', '我會盯著{x}。', '大家看看{x}吧。', '{x}說的話對不起來。'],
  sure: ['{x}就是狼，相信我！', '投{x}，我很確定。', '別被{x}騙了！'],
  peace: ['我覺得狼不在我們之中。', '今天也許不該投任何人。', '大家先冷靜，說不定沒有狼。'],
  unsure: ['我還沒想清楚是誰。', '有人的說法對不上嗎？', '再想想昨晚發生的事。', '現在下結論還太早。', '誰還沒說自己是誰？', '安靜的人也要注意。'],
  ask: ['{x}，你是什麼身分？', '{x}，你昨晚看到什麼了嗎？', '{x}，你覺得是誰？'],
  agree: ['有道理，{x}很可疑。', '我也懷疑{x}。', '那就投{x}吧。'],
  doubt: ['我懷疑{x}在說謊。', '{x}說的話我不太買帳。', '{x}，你說的和我知道的對不上。'],
  trust: ['我相信{x}。', '{x}說得很清楚，我信。', '好，先當{x}是好人。'],
  confess: ['{x}自己說是狼？那就投{x}。', '{x}真的是狼，還是想被投出去？'],
  listen: ['先聽{x}怎麼解釋。', '{x}，換你說說看。', '先別急，還不能確定是{x}。'],
  defend: ['不是我，你看錯人了。', '你急著指我，才奇怪吧。', '我說的都是真的。', '投我就正中狼的下懷。'],
  answer: ['我知道的都說了。', '我也還在想。', '先聽聽別人怎麼說。'],
  goat: ['嗯……我昨晚做了一件壞事。', '你們最好別問我。', '如果我說我是狼呢？'],
  whisper: ['我信你。你覺得是{x}嗎？', '小心{x}。', '等等一起投{x}？'],
};

// used：已經有人說過的話，盡量不重複
export function line(kind, rng, targetName = '', used = []) {
  const all = LINES[kind].map((text) => text.replaceAll('{x}', targetName));
  const fresh = all.filter((text) => !used.includes(text));
  return rng.pick(fresh.length ? fresh : all);
}
