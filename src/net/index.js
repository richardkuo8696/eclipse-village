// 連線層入口。用法見 src/net/README.md。
import { GuestRoom, HostRoom, savedSeat, savedSession } from './room.js';
import { normalizeCode, sleep } from './util.js';

export { ERROR_TEXT, NetError, normalizeCode } from './util.js';
export { canHear, canSpeak } from './comms.js';
export { createClipRecorder, speak, stopSpeaking } from './clips.js';

/** 開房。失敗丟出 NetError，err.message 可直接顯示。 */
export function createRoom({ name, profile, peerOptions } = {}) {
  return HostRoom.create({ name, profile, peerOptions });
}

/** 用房號加入。之前在同一台裝置玩過這個房間，會坐回原位。 */
export function joinRoom({ code, name, profile, peerOptions } = {}) {
  const clean = normalizeCode(code);
  return GuestRoom.join({ code: clean, name, profile, peerOptions, seat: clean ? savedSeat(clean) : null });
}

/** 重新整理後回到原本的房間；沒有可以回去的房間時回傳 null。 */
export async function restoreRoom({ peerOptions } = {}) {
  const saved = savedSession();
  if (!saved) return null;
  if (saved.role === 'host') return HostRoom.create({ saved, peerOptions });
  for (let tries = 0; ; tries++) {
    try {
      return await GuestRoom.join({ ...saved, peerOptions });
    } catch (err) {
      // 房主可能也正在重新整理，多等一下。
      if (tries >= 4 || !['room-not-found', 'connect-failed'].includes(err.code)) throw err;
      await sleep(2000);
    }
  }
}

/** 有可以回去的房間嗎？回傳 { code, role } 或 null。 */
export function resumable() {
  const s = savedSession();
  return s && { code: s.code, role: s.role };
}

export function inviteLink(code) {
  return `${location.origin}${location.pathname}#${code}`;
}

export function codeFromUrl() {
  return normalizeCode(location.hash.slice(1)) ?? normalizeCode(new URLSearchParams(location.search).get('room'));
}
