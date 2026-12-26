// 擊殺演出和結果揭曉的時間表，畫面和聲音共用，秒數才會對齊。
// 種類只看公開的結果：vote 投票處決、bite 夜裡遇害、shot 獵人開槍。
// 夜裡是被咬還是被毒不公開，所以只有一種演法。

/** 一次擊殺裡的時間點（秒）：命中、膝蓋著地、倒地、結束 */
export const KILL = { hit: 0.9, knee: 1.45, ground: 2, end: 3.2 };

/** 一個接一個演。第三個以後和第三個一起，才不會等太久。kills：[{ id, kind }] */
export const schedule = (kills, from = 0) => kills.map((k, i) => ({ ...k, at: from + Math.min(i, 2) * KILL.end }));
export const killsLength = (n) => Math.min(n, 3) * KILL.end;

const FIRST = 2.2; // 先看大家走向誰
export const SWAP = 1.7; // 每次換回身分的長度
const LONG_FACES = 1.9; // 多夜玩法結束時，過場演完就翻開所有人的身分
/** 多夜玩法每一段從第幾秒開始演出局：天亮的過場演完、大家走向自己投的人之後、獵人一選好 */
export const LONG_FROM = { bite: 3.1, vote: FIRST, shot: 0.3 };

/**
 * 多夜玩法這一段要演誰出局。只用公開的欄位。
 * 回傳 { kills, ready }：ready 是演完、可以出現說明卡片的秒數；沒有東西要演時是 null。
 */
export function longPlan({ phase, step, long }) {
  const kind = step ? (step.kind === 'after' ? 'shot' : null) : { dawn: 'bite', verdict: 'vote' }[phase];
  if (!kind || !long || long.rush) return null;
  const kills = schedule(long.news.map((id) => ({ id, kind })), LONG_FROM[kind]);
  if (kills.length) return { kills, ready: LONG_FROM[kind] + killsLength(kills.length) + 0.2 };
  return kind === 'vote' ? { kills, ready: 2.6 } : null;
}

/** 結果畫面：先投票出局，再是被獵人帶走的。多夜玩法的出局早就演過，這裡不再演 */
export function killPlan(result) {
  if (result.history) return [];
  const shot = new Set((result.shots ?? []).map((s) => s.target));
  const ids = [...result.out].sort((a, b) => shot.has(a) - shot.has(b));
  return schedule(ids.map((id) => ({ id, kind: shot.has(id) ? 'shot' : 'vote' })), FIRST);
}

/** 結果畫面的時間表：out 出局、swaps 換回真相、swap 每次交換的長度、done 誰贏了 */
export function revealTimes(result) {
  if (result.history) return { out: LONG_FACES, swaps: LONG_FACES, swap: SWAP, done: LONG_FACES + 2.4 };
  const n = result.out.length;
  const swaps = FIRST + (n ? killsLength(n) + 1.4 : 2.6);
  return { out: FIRST, swaps, swap: SWAP, done: swaps + 2.1 + (result.swaps?.length ?? 0) * SWAP };
}
