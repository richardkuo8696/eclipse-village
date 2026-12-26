// 個人特效：每個人挑一種，進場、投票、出局、勝利都用它。別人也看得到。
// 只看玩家自己的選擇和公開的事，和身分完全無關。

/** shape 是 src/scene/fx.js 裡的形狀編號；rise 上升、sway 左右飄、spin 旋轉 */
export const EFFECTS = {
  moon: { name: '月光', colors: ['#fff3c4', '#9fb8ff', '#ffd46b'], shape: 0, rise: 0.2, sway: 0.1, spin: 0.6 },
  sakura: { name: '櫻花', colors: ['#ffd3e4', '#ff8fbc', '#fff2f7'], shape: 1, rise: -0.1, sway: 0.34, spin: 2.4 },
  flame: { name: '火焰', colors: ['#ffe27a', '#ff8a2b', '#ff4a2b'], shape: 2, rise: 0.7, sway: 0.08, spin: 0 },
  bolt: { name: '雷電', colors: ['#f7fbff', '#6fe3ff', '#ffe95c'], shape: 3, rise: 0.3, sway: 0, spin: 0.3 },
  ice: { name: '冰晶', colors: ['#ffffff', '#a8ecff', '#6fb7ff'], shape: 4, rise: -0.15, sway: 0.12, spin: 1.1 },
  butterfly: { name: '蝴蝶', colors: ['#7ff0e0', '#5aa8ff', '#d59bff'], shape: 5, rise: 0.35, sway: 0.42, spin: 0.25 },
  star: { name: '星光', colors: ['#fff6b8', '#ffc93c', '#ffffff'], shape: 6, rise: 0.15, sway: 0.05, spin: 1.6 },
  feather: { name: '羽毛', colors: ['#ffffff', '#c9b8ff', '#7d6bd6'], shape: 7, rise: -0.25, sway: 0.4, spin: 0.9 },
};
export const EFFECT_IDS = Object.keys(EFFECTS);
export const DEFAULT_EFFECT = 'moon';

/** 四個會出現特效的時候，和各自的長度（秒） */
export const MOMENTS = { arrive: { name: '進場', sec: 1.9 }, vote: { name: '投票', sec: 1 }, win: { name: '勝利', sec: 3.6 }, down: { name: '出局', sec: 2.8 } };

/** 資料可能來自別人的裝置，不認得的一律換成預設 */
export const cleanEffect = (id) => (typeof id === 'string' && Object.hasOwn(EFFECTS, id) ? id : DEFAULT_EFFECT);
/** 電腦玩家輪流用不同的特效 */
export const botEffect = (n) => EFFECT_IDS[(n * 3 + 1) % EFFECT_IDS.length];
