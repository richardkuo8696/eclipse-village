// 聲音清單。檔案在 docs/assets/audio/<名稱>.mp3，由 tools/audio/ 產生。

/** 音樂一圈的長度（秒）。檔案後面還有 TAIL 秒尾音，下一圈會疊上去，所以沒有接縫 */
export const LOOPS = {
  village: 72 * 60 / 92, // 首頁、等人、結果之後
  night: 48 * 60 / 66,
  day: 96 * 60 / 104,
  vote: 48 * 60 / 120,
};
export const TAIL = 4;

/** 自己操作時的聲音。介面只能播放這些，所有角色都相同 */
export const PERSONAL = ['tap', 'confirm', 'cancel', 'click', 'message'];

/** 全場都聽得到的提示，只由 cues.js 依公開資訊決定何時播放 */
export const PUBLIC = ['join', 'leave', 'title', 'deal', 'nightfall', 'beat', 'vision', 'dawn', 'vote-open', 'tick', 'hurry',
  'reveal',
  'kill-vote', 'kill-bite', 'kill-shot', 'kill-poison', // 每段 3.2 秒，0.9 秒命中
  'swap', 'win-village', 'win-wolf', 'win-scapegoat', 'win-none'];

/** 旁白。台詞在 tools/audio/narrate.py，對所有人都一樣 */
export const LINES = ['deal', 'open', 'tap', 'tap-more', 'tap-lamp', 'look', 'dawn', 'dawn-lamp', 'day', 'hurry', 'vote', 'result',
  'night-again', 'dawn-out', 'dawn-safe', 'verdict-out', 'verdict-none', 'shot', 'shot-out', 'shot-none', 'finish', // 多夜玩法
  'village', 'wolf', 'scapegoat', 'none', 'many'];

/** 開場教學動畫的旁白，只由 demo() 播放，第一次呼叫時才下載 */
export const INTRO = ['open', 'card', 'tap', 'look', 'swap', 'talk', 'vote', 'end',
  'l-open', 'l-wolf', 'l-help', 'l-dawn', 'l-talk', 'l-vote', 'l-again', 'l-end', 'l-lose'].map((n) => `intro-${n}`);
