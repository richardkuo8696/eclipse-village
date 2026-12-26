import { MOONS } from '../shared/moons.js';
import { ROLES } from '../shared/roles.js';
import { isWolf } from './abilities.js';

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 12;
export const MOON_CARDS = 3;

const expand = (text) => text.trim().split(/\s+/).flatMap((token) => {
  const [id, times = 1] = token.split('*');
  return Array(Number(times)).fill(id);
});
const decks = (table) => Object.fromEntries(Object.entries(table).map(([n, text]) => [n, expand(text)]));

// 最容易上手：每個角色都只有一個動作，一張圖就能說明。
const FIRST = decks({
  3: 'werewolf*2 seer thief hunter mayor',
  4: 'werewolf*2 seer thief villager hunter mayor',
  5: 'werewolf*2 seer thief villager*2 hunter mayor',
  6: 'werewolf*2 seer thief trickster villager*2 hunter mayor',
  7: 'werewolf*2 seer thief trickster villager*2 hunter mayor insomniac',
  8: 'werewolf*3 scapegoat seer thief trickster villager*2 hunter insomniac',
  9: 'werewolf*3 seer thief trickster villager*2 hunter mayor insomniac scapegoat',
  10: 'werewolf*3 seer thief trickster villager*3 hunter mayor insomniac scapegoat',
  11: 'werewolf*3 seer thief trickster villager*2 hunter mayor insomniac scapegoat twins*2',
  12: 'werewolf*4 seer thief trickster villager*2 hunter mayor insomniac scapegoat twins*2',
});

const CLASSIC = decks({
  3: 'werewolf*2 seer thief trickster villager',
  4: 'werewolf*2 seer thief trickster villager insomniac',
  5: 'werewolf*2 minion seer thief trickster insomniac drunk',
  6: 'werewolf*2 minion seer thief trickster drunk insomniac hunter',
  7: 'werewolf*2 minion seer thief trickster drunk insomniac scapegoat hunter',
  8: 'werewolf*2 minion seer thief trickster drunk insomniac scapegoat hunter villager',
  9: 'werewolf*3 minion seer thief trickster drunk insomniac scapegoat twins*2',
  10: 'werewolf*3 minion seer thief trickster drunk insomniac scapegoat hunter twins*2',
  11: 'werewolf*3 minion seer thief trickster drunk insomniac scapegoat hunter twins*2 villager',
  12: 'werewolf*3 minion seer thief trickster drunk insomniac scapegoat hunter twins*2 villager*2',
});

const ECLIPSE = decks({
  3: 'werewolf hushwolf seer thief alchemist bellringer',
  4: 'werewolf hushwolf seer thief trickster bellringer alchemist',
  5: 'werewolf hushwolf scapegoat seer thief trickster bellringer alchemist',
  6: 'werewolf hushwolf scapegoat minion seer thief trickster alchemist rooster',
  7: 'werewolf hushwolf scapegoat minion seer thief trickster alchemist rooster mayor',
  8: 'werewolf hushwolf scapegoat minion seer thief trickster alchemist bellringer rooster mayor',
  9: 'werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer rooster mayor',
  10: 'werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer rooster mayor hunter',
  11: 'werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer insomniac mayor twins*2',
  12: 'werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer insomniac mayor hunter twins*2',
});

const CHAOS = decks({
  3: 'werewolf*2 thief trickster drunk insomniac',
  4: 'werewolf*2 thief trickster drunk insomniac bellringer',
  5: 'werewolf*2 thief trickster drunk insomniac bellringer seer',
  6: 'werewolf hushwolf thief trickster drunk insomniac bellringer seer scapegoat',
  7: 'werewolf hushwolf thief trickster drunk insomniac bellringer seer scapegoat alchemist',
  8: 'werewolf hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist',
  9: 'werewolf*2 hushwolf thief trickster drunk insomniac bellringer seer scapegoat alchemist mayor',
  10: 'werewolf*2 hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist mayor',
  11: 'werewolf*2 hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist twins*2',
  12: 'werewolf*2 hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist mayor twins*2',
});

const VIGIL = decks({
  3: 'werewolf*2 seer thief alchemist insomniac',
  4: 'werewolf*2 seer thief alchemist insomniac hunter',
  5: 'werewolf hushwolf minion seer thief alchemist insomniac hunter',
  6: 'werewolf hushwolf minion seer thief alchemist insomniac hunter rooster',
  7: 'werewolf*2 hushwolf minion seer thief alchemist insomniac hunter rooster',
  8: 'werewolf*2 hushwolf minion seer thief alchemist insomniac hunter rooster mayor',
  9: 'werewolf*2 hushwolf minion seer thief alchemist insomniac hunter rooster mayor villager',
  10: 'werewolf*3 hushwolf minion seer thief alchemist insomniac hunter rooster mayor villager',
  11: 'werewolf*3 hushwolf minion seer thief alchemist insomniac hunter rooster mayor twins*2',
  12: 'werewolf*3 hushwolf minion seer thief alchemist insomniac hunter rooster mayor villager twins*2',
});

// 多夜玩法：每人一張牌，沒有月石。人數和勝率用電腦對局調過。
const LONG = decks({
  6: 'werewolf*2 seer hunter villager*2',
  7: 'werewolf*2 seer hunter villager*3',
  8: 'werewolf*3 seer witch hunter villager*2',
  9: 'werewolf*3 seer witch hunter villager*3',
  10: 'werewolf*3 seer witch hunter guard villager*3',
  11: 'werewolf*4 seer witch hunter guard villager*3',
  12: 'werewolf*4 seer witch hunter guard villager*4',
});

const EVEN_MOONS = { calm: 2, bright: 2, mirror: 2, swift: 1, blood: 2, twinfires: 2 };

// dayScale 調整討論時間；long 表示好幾個夜晚的玩法，規則在 long.js；coop 表示真人一開始一定不會拿到狼；simple 表示夜晚只用技能或猜狼。
export const DEFAULT_MODE = 'first';
export const MODES = {
  first: { id: 'first', name: '初月夜', line: '第一次玩，從這裡開始', minPlayers: 3, maxPlayers: 12, decks: FIRST, moons: { calm: 1 }, dayScale: 1, simple: true },
  long: { id: 'long', name: '狼人殺', line: '好幾個夜晚，每晚少一人', minPlayers: 6, maxPlayers: 12, decks: LONG, moons: { calm: 1 }, dayScale: 1, long: true },
  eclipse: { id: 'eclipse', name: '月蝕夜', line: '全新角色，每晚月相都不同', minPlayers: 3, maxPlayers: 12, decks: ECLIPSE, moons: EVEN_MOONS, dayScale: 1 },
  classic: { id: 'classic', name: '經典夜', line: '最純粹的一夜推理', minPlayers: 3, maxPlayers: 12, decks: CLASSIC, moons: { calm: 1 }, dayScale: 1 },
  blitz: { id: 'blitz', name: '閃電夜', line: '一分鐘決勝負', minPlayers: 3, maxPlayers: 12, decks: CLASSIC, moons: { calm: 1, bright: 1 }, dayScale: 0.4 },
  chaos: { id: 'chaos', name: '換魂夜', line: '天亮時，你可能不是你', minPlayers: 3, maxPlayers: 12, decks: CHAOS, moons: { mirror: 1 }, dayScale: 1 },
  bloodfeast: { id: 'bloodfeast', name: '血月宴', line: '多人大亂鬥，一次倒下兩個', minPlayers: 7, maxPlayers: 12, decks: ECLIPSE, moons: { blood: 1 }, dayScale: 1.1 },
  vigil: { id: 'vigil', name: '合力抓狼', line: '真人合作，揪出電腦狼', minPlayers: 3, maxPlayers: 12, decks: VIGIL, moons: { calm: 2, bright: 1 }, dayScale: 1, coop: true, minBots: 2 },
};

const SECOND = 1000;

// 各階段長度只由模式、月相、人數和節奏決定，和任何人的身分無關。
// 看牌、看結果的階段是上限，真人都按了「看完了」就提早結束。
// 節奏 'wait'（自己玩）除了討論都沒有倒數，也不必為了藏身分而多等。
// talk 是指定的討論秒數，沒有就依模式、月相、人數計算。
export function phaseTimes(modeId, moonId, n, pace, talk = null) {
  const day = Math.min(300, 75 + 20 * n) * MODES[modeId].dayScale * (moonId === 'swift' ? 2 / 3 : 1);
  const seconds = talk ?? Math.round(Math.max(45, day));
  const hold = pace === 'wait' ? 0 : 1;
  return {
    deal: 45 * SECOND,
    open: 20 * SECOND, // 入夜，認出同伴
    tap: 30 * SECOND, // 每一拍的上限
    tapMin: 4 * SECOND * hold, // 就算全員很快點完也等到這時
    vision: 20 * SECOND, // 每一拍之後，所有人同時看結果
    dawn: 20 * SECOND,
    day: seconds * SECOND,
    dayMin: 10 * SECOND * hold,
    vote: 25 * SECOND,
    voteSettle: 3 * SECOND * hold, // 全員投完後，留一點時間反悔
    silence: Math.min(40, Math.round(seconds / 3)) * SECOND,
    split: Math.min(60, Math.round(seconds / 2)) * SECOND,
  };
}

// 多夜玩法。alive 是還在場的人數，人越少討論越短
export function longTimes(alive, pace, talk = null) {
  const hold = pace === 'wait' ? 0 : 1;
  return {
    deal: 45 * SECOND,
    open: 20 * SECOND,
    tap: 30 * SECOND,
    tapMin: 4 * SECOND * hold,
    vision: 15 * SECOND,
    dawn: 15 * SECOND,
    shot: 20 * SECOND, // 獵人開槍
    day: (talk ?? 45 + 12 * alive) * SECOND,
    dayMin: 10 * SECOND * hold,
    vote: 25 * SECOND,
    voteSettle: 3 * SECOND * hold,
    verdict: 15 * SECOND,
  };
}

export function deckFor(modeId, n) {
  const deck = MODES[modeId]?.decks[n];
  if (!deck) throw new Error(`模式 ${modeId} 不支援 ${n} 人`);
  return [...deck];
}

// 第一課的牌組：拿掉要點兩次的搗蛋鬼，夜晚只剩一拍
export const lessonDeck = (n) => deckFor(DEFAULT_MODE, n).map((role) => (role === 'trickster' ? 'villager' : role));

export function moonsFor(modeId, n) {
  const fits = Object.entries(MODES[modeId].moons).filter(([id]) => MOONS[id].minPlayers <= n);
  return fits.length ? Object.fromEntries(fits) : { calm: 1 };
}

export function modesFor(n) {
  return Object.values(MODES).filter((m) => n >= m.minPlayers && n <= m.maxPlayers).map((m) => m.id);
}

// 真人少時建議補到幾人：至少 5 人才有足夠的懷疑對象。
export function suggestedSize(humans, modeId = DEFAULT_MODE) {
  const mode = MODES[modeId];
  const least = mode.long ? 8 : 5; // 多夜玩法 8 人才有女巫
  const target = Math.max(humans + (mode.minBots ?? 0), least);
  return Math.min(mode.maxPlayers, Math.max(mode.minPlayers, target));
}

export function checkDeck(deck, n) {
  if (!Array.isArray(deck) || deck.length !== n + MOON_CARDS) return `需要 ${n + MOON_CARDS} 張角色`;
  if (deck.some((id) => !Object.hasOwn(ROLES, id))) return '有不認識的角色';
  if (!deck.some((id) => isWolf(id))) return '至少要有一隻狼';
  return null;
}
