// 誰能對誰說話。文字由房主把關，語音由每個人的瀏覽器把關，兩邊用同一份規則。

export const OPEN_COMMS = Object.freeze({
  voice: true,      // 語音通話
  video: true,      // 視訊
  chat: true,       // 公開文字與語音訊息
  whisper: true,    // 密語
  silenced: [],     // 不能說話、打字的玩家（仍聽得到）
  groups: null,     // [[id...],[id...]]：只聽得到同組；沒被分到組的人視為獨自一組
});

export function normalizeComms(input, base = OPEN_COMMS) {
  const c = { ...base, ...input };
  const ids = (list) => (Array.isArray(list) ? list.map(String) : []);
  return {
    voice: !!c.voice,
    video: !!c.video,
    chat: !!c.chat,
    whisper: !!c.whisper,
    silenced: ids(c.silenced),
    groups: Array.isArray(c.groups) && c.groups.length ? c.groups.map(ids) : null,
  };
}

export function sameGroup(comms, a, b) {
  return a === b || !comms.groups || comms.groups.some((g) => g.includes(a) && g.includes(b));
}

export function canSpeak(comms, id) {
  return comms.voice && !comms.silenced.includes(id);
}

export function canSee(comms, from, to) {
  return comms.video && sameGroup(comms, from, to);
}

export function canHear(comms, from, to) {
  return canSpeak(comms, from) && sameGroup(comms, from, to);
}
