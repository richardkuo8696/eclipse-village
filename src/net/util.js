// 連線層共用的小工具：事件、亂數、文字清理、錯誤代碼。

export class Emitter {
  #handlers = new Map();

  /** 訂閱事件，回傳取消訂閱的函式。 */
  on(type, fn) {
    if (!this.#handlers.has(type)) this.#handlers.set(type, new Set());
    this.#handlers.get(type).add(fn);
    return () => this.off(type, fn);
  }

  off(type, fn) {
    this.#handlers.get(type)?.delete(fn);
  }

  emit(type, data) {
    for (const fn of [...(this.#handlers.get(type) ?? [])]) {
      // 一個監聽者出錯，不應該讓整條連線跟著停下來。
      try { fn(data); } catch (err) { console.error(`[net] "${type}" 的監聽函式出錯`, err); }
    }
  }
}

/** 給介面直接顯示的錯誤說明。 */
export const ERROR_TEXT = {
  'room-not-found': '找不到這個房間，請確認房號，或請房主重新整理。',
  'signal-failed': '連不上配對服務，請檢查網路後再試一次。',
  'connect-failed': '找到房間了，但無法和房主建立連線。請換一個網路再試。',
  'code-taken': '這個房間正在另一個分頁開著。',
  'full': '房間已經滿了。',
  'in-progress': '這一局已經開始，請等下一局。',
  'version': '遊戲版本不同，請重新整理網頁。',
  'removed': '你已經被移出這個房間。',
  'replaced': '你在另一個分頁進入了同一個房間。',
  'host-left': '房主已經關閉房間。',
  'left': '你已經離開房間。',
  'closed': '房間已經關閉。',
  'silenced': '你現在不能說話或打字。',
  'chat-off': '現在不能聊天。',
  'whisper-off': '現在不能傳密語。',
  'bad-target': '現在不能傳給這位玩家。',
  'too-fast': '傳得太快了，請稍等一下。',
  'too-long': '內容太長了。',
  'empty': '沒有內容可以傳送。',
  'host-error': '房主端處理時發生錯誤。',
  'mic-denied': '麥克風沒有取得授權。你仍然可以收聽。',
  'mic-missing': '找不到麥克風。你仍然可以收聽。',
  'mic-failed': '麥克風無法使用。你仍然可以收聽。',
  'camera-denied': '鏡頭沒有取得授權。',
  'camera-missing': '找不到鏡頭。',
  'camera-failed': '鏡頭無法使用，可能正被其他程式占用。',
  'camera-full': '同時開鏡頭的人已達上限。',
  'unsupported': '這個瀏覽器不支援錄音。',
};

export class NetError extends Error {
  constructor(code) {
    super(ERROR_TEXT[code] ?? code);
    this.name = 'NetError';
    this.code = code;
  }
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** 去掉 0/O、1/I/L，房號用唸的也不會弄錯。 */
export const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const CODE_LENGTH = 5;

export function randomString(length, alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789') {
  let out = '';
  while (out.length < length) {
    for (const b of crypto.getRandomValues(new Uint8Array(length * 2))) {
      // 捨去會造成機率不均的尾段。
      if (b < 256 - (256 % alphabet.length) && out.length < length) out += alphabet[b % alphabet.length];
    }
  }
  return out;
}

export const newCode = () => randomString(CODE_LENGTH, CODE_ALPHABET);

export function normalizeCode(input) {
  const code = String(input ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return code.length === CODE_LENGTH && [...code].every((c) => CODE_ALPHABET.includes(c)) ? code : null;
}

export function cleanName(input) {
  const name = String(input ?? '').replace(/[\p{C}\s]+/gu, ' ').trim();
  return [...name].slice(0, 12).join('') || '旅人';
}

export function cleanText(input) {
  return String(input ?? '').replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]+/gu, ' ').trim();
}

/** 只接受小型的純物件，避免有人塞爆大家的記憶體。 */
export function smallObject(value, maxChars) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const json = JSON.stringify(value);
  return json.length <= maxChars ? JSON.parse(json) : null;
}

export function readStore(store, key) {
  try { return JSON.parse(globalThis[store].getItem(key)); } catch { return null; }
}

export function writeStore(store, key, value) {
  try {
    if (value == null) globalThis[store].removeItem(key);
    else globalThis[store].setItem(key, JSON.stringify(value));
    return true;
  } catch { return false; } // 無痕模式或空間不足時，遊戲照常進行，只是重整後不能還原。
}
