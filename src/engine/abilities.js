// 每個角色在夜裡每一拍各做什麼。名稱、陣營、說明在 src/shared/roles.js。
//
// 每個人每一拍都剛好點一下，不分角色，旁人從動作看不出身分。
// 進階玩法三拍：
//   第一拍、第二拍：角色技能，沒有技能的人用直覺猜測
//   第三拍：所有人各送出一盞燈
// 新手玩法（simple）只有一拍；牌組裡有要點兩次的角色才有第二拍。
//   沒有技能可用的人一律猜誰是狼，沒有送燈和其他直覺
//
// tap 的種類：
//   see 查看  steal 偷走  swap 對調（兩拍各選一人）  compare 比對（兩拍各選一人）
//   sink 和底牌交換  hush 噤聲  peek 獨狼看底牌  crow 天亮翻底牌
//   suspect 猜誰是狼  sniff 猜誰握有情報  omen 猜誰會出局  lantern 送燈
import { ROLES } from '../shared/roles.js';

const TAPS = {
  werewolf: ['sniff', 'omen'],
  hushwolf: ['hush', 'sniff'],
  minion: ['sniff', 'omen'],
  seer: ['see', 'suspect'],
  thief: ['steal', 'suspect'],
  trickster: ['swap', 'swap'],
  drunk: ['sink', 'suspect'],
  insomniac: ['suspect', 'omen'],
  twins: ['suspect', 'omen'],
  hunter: ['suspect', 'omen'],
  villager: ['suspect', 'omen'],
  scapegoat: ['suspect', 'omen'],
  bellringer: ['suspect', 'omen'],
  alchemist: ['compare', 'compare'],
  rooster: ['crow', 'suspect'],
  mayor: ['suspect', 'omen'],
  witch: ['suspect', 'omen'], // 女巫和守衛的能力只在多夜玩法有用，見 long.js
  guard: ['suspect', 'omen'],
};

const LANTERN_BEAT = 2;
const TWO_TAPS = ['trickster', 'alchemist'];
export const WOLVES = ['werewolf', 'hushwolf'];
export const EYES = ['seer', 'alchemist', 'bellringer', 'insomniac', 'twins', 'rooster'];
const POOL_TAPS = { sink: ['c'], peek: ['c'], crow: ['c'], see: ['p', 'c'] };

export const isWolf = (role) => WOLVES.includes(role);
export const teamOf = (role) => ROLES[role].team;

// 一局的夜晚有幾拍
export function beatsFor(deck, simple) {
  if (!simple) return LANTERN_BEAT + 1;
  return deck.some((role) => TWO_TAPS.includes(role)) ? 2 : 1;
}

export function tapFor(role, beat, { loneWolf, simple }) {
  if (beat === LANTERN_BEAT) return 'lantern';
  if (role === 'werewolf' && beat === 0 && loneWolf) return 'peek';
  const tap = TAPS[role][beat];
  return simple && (tap === 'sniff' || tap === 'omen') ? 'suspect' : tap;
}

export const zonesOf = (tap) => POOL_TAPS[tap] ?? ['p'];
