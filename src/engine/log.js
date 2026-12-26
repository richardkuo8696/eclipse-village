// 公開紀錄、悄悄話和宣稱。一夜和多夜玩法共用。
import { ROLES } from '../shared/roles.js';

const TEXT_MAX = 200;
const LOG_MAX = 400;
const WORDS = ['same', 'different', 'wolf', 'good', 'heal', 'poison']; // 宣稱結果可以用的字
const slot = (id) => `p:${id}`;

export function write(s, now, entry, hears) {
  s.log.push({ id: s.nextLog++, at: now, ...entry, ...(hears ? { hears } : {}) });
  if (s.log.length > LOG_MAX) s.log.shift();
  return s.log[s.log.length - 1];
}
export const system = (s, now, text) => write(s, now, { from: null, kind: 'system', text });

export const cleanText = (text) => (typeof text === 'string' ? text.trim().slice(0, TEXT_MAX) : '');

// 宣稱只檢查格式，內容可以說謊
export function cleanClaim(s, { role, target, targets = target ? [target] : [], result }, pool = []) {
  if (!s.deck.includes(role)) return null;
  const valid = [...s.players.map((p) => slot(p.id)), ...pool];
  if (!Array.isArray(targets) || targets.length > 2 || targets.some((t) => !valid.includes(t))) return null;
  const okRole = (r) => typeof r === 'string' && Object.hasOwn(ROLES, r);
  const okResult = result === undefined || result === null || WORDS.includes(result)
    || okRole(result) || (Number.isInteger(result) && result >= 0 && result <= s.players.length)
    || (Array.isArray(result) && result.length > 0 && result.length <= 2 && result.every(okRole));
  if (!okResult) return null;
  return { role, targets: [...targets], ...(targets.length ? { target: targets[0] } : {}), ...(result != null ? { result } : {}) };
}

export function logFor(s, id) {
  const out = [];
  for (const { hears, ...entry } of s.log) {
    if (hears && !hears.includes(id)) {
      // 悄悄話的「誰傳給誰」是公開的，其他對話隔著營火聽不到
      if (!entry.to) continue;
    }
    if (entry.to && entry.to !== id && entry.from !== id) {
      const { text, clipId, ms, ...rest } = entry;
      out.push(rest);
    } else out.push(entry);
  }
  return out;
}
