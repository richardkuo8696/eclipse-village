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

/** 一夜玩法的結果：先投票出局，再是被獵人帶走的 */
export function killPlan(result) {
  const shot = new Set((result.shots ?? []).map((s) => s.target));
  const ids = [...result.out].sort((a, b) => shot.has(a) - shot.has(b));
  return schedule(ids.map((id) => ({ id, kind: shot.has(id) ? 'shot' : 'vote' })), FIRST);
}

/** 結果畫面的時間表：out 出局、swaps 換回真相、swap 每次交換的長度、done 誰贏了 */
export function revealTimes(result) {
  const n = result.out.length;
  const swaps = FIRST + (n ? killsLength(n) + 1.4 : 2.6);
  return { out: FIRST, swaps, swap: SWAP, done: swaps + 2.1 + (result.swaps?.length ?? 0) * SWAP };
}
