// 圖示旁的短文字。圖示是主角，文字給看不懂圖的人。角色與月相直接讀共用表，不重寫。
import { ROLES } from '../shared/roles.js';
import { MOONS } from '../shared/moons.js';

/** 按鈕與狀態圖示：[名稱, 一句說明] */
export const ICON_TEXT = {
  tap: ['點一下', '選這個人'],
  hold: ['按住', '按住才看，放開就蓋住'],
  sleep: ['跳過', '這一輪不選人'],
  peace: ['不投人', '今天不投任何人'],
  lantern: ['送燈', '送一盞燈給你相信的人'],
  mic: ['說話', '開啟麥克風'],
  micOff: ['靜音', '別人聽不到你'],
  chat: ['打字', '傳訊息給大家'],
  whisper: ['悄悄話', '只傳給一個人'],
  play: ['開始', '開始遊戲'],
  invite: ['邀請', '找朋友一起玩'],
  help: ['說明', '看所有圖示的意思'],
  replay: ['再玩', '再玩一局'],
  close: ['關閉', '離開這個畫面'],
};

/** 一局的步驟，順序就是遊戲順序 */
export const STEPS = [
  ['hold', '看身分', '按住牌，看你是誰'],
  ['calm', '夜晚', '大家一起點，照畫面說的做'],
  ['trickster', '換牌', '你的身分可能已經被換走'],
  ['chat', '白天', '一起討論，可以說謊'],
  ['tap', '投票', '點出現在的狼人'],
];

/** 任何圖示的 { name, line }；沒有文字的圖示回傳 null */
export function textFor(id) {
  const shared = ROLES[id] || MOONS[id];
  if (shared) return { name: shared.name, line: shared.line };
  return ICON_TEXT[id] ? { name: ICON_TEXT[id][0], line: ICON_TEXT[id][1] } : null;
}
