// 什麼時候該有什麼聲音。純函式，不碰瀏覽器，方便測試。
//
// 不洩漏身分的關鍵在 publicPart：後面的程式只看得到它挑出來的公開資料，
// 拿不到 view.me、view.prompt、view.reveals，所以聲音不可能因角色而不同。

import { KILL, killPlan, LONG_FROM, longPlan, revealTimes } from '../shared/reveal.js';

const sfx = (name, at = 0) => ({ type: 'sfx', name, at });
const say = (name, at = 0) => ({ type: 'say', name, at });
const music = (name, at = 0) => ({ type: 'music', name, at });

/** 夜晚的小段，或多夜玩法裡獵人出局後的開槍（shot）與結果（after）。不含是誰，聲音用不到 */
function stepOf(view) {
  if (!view?.step) return null;
  const { kind, index, total } = view.step;
  if (view.phase === 'night') return { kind, index, total };
  return kind === 'shot' || kind === 'after' ? { kind } : null;
}

/** 擊殺音效。同時倒下的人只播一聲，不然會太大聲。時間和畫面讀同一份 shared/reveal.js */
function killCues(kills = []) {
  const seen = new Map(kills.map(({ kind, at }) => [`${kind}:${at}`, sfx(`kill-${kind}`, at)]));
  return [...seen.values()];
}

export function publicPart(state) {
  const { room, view } = state;
  const result = view?.phase === 'result' ? view.result : null;
  return {
    phase: view?.phase ?? (room ? 'lobby' : 'home'),
    step: stepOf(view),
    // 多夜玩法：剛才有沒有人出局（那時已公開翻牌）、是否正在快轉到結局
    long: view?.long ? { fell: view.long.news.length > 0, rush: view.long.rush, kills: killCues(longPlan(view)?.kills) } : null,
    lamps: view?.players.some((p) => p.lanterns !== null) ?? false, // 新手玩法沒有送燈
    endsAt: view?.endsAt ?? null,
    left: view?.endsAt ? view.endsAt - view.now : null,
    people: room?.players.length ?? 0,
    result: result && { winners: result.winners, kills: killCues(killPlan(result)), swaps: result.swaps?.length ?? 0, times: revealTimes(result) },
    together: !!room?.together,
    speaker: !room?.together || room.hostId === room.me, // 同桌時只有房主的裝置播放
  };
}

export const stageOf = (p) => (p.step ? `${p.phase}:${p.step.index ?? ''}:${p.step.kind}` : p.phase);

/** 真人都出局後快轉，每段不到一秒，只留一首音樂，不播提示 */
const rushing = (p) => !!p.long?.rush && p.phase !== 'result';

const MUSIC = { home: 'village', lobby: 'village', deal: 'night', night: 'night', dawn: null, verdict: null, day: 'day', vote: 'vote', result: null };

/** 這個階段的背景音樂。結果畫面先安靜，揭曉完再由 cue 接回村莊音樂 */
export function musicFor(p) {
  if (!p.speaker) return null;
  return rushing(p) ? 'night' : MUSIC[p.phase] ?? null;
}

/** 過場大字開始落下的秒數，見 src/ui 的過場動畫。玩家可能提早跳過，所以旁白不等過場播完 */
const TITLE = 0.12;

const NIGHT = {
  open: () => [sfx('nightfall'), sfx('title', TITLE), say('open', 0.9)],
  tap: ({ index, total }) => [sfx('beat'), say(total === 3 && index === 2 ? 'tap-lamp' : index ? 'tap-more' : 'tap', 0.35)],
  vision: () => [sfx('vision'), say('look', 0.7)],
};

/** 第二晚起沒有「入夜」那一段，所以在當晚第一拍宣布天黑 */
const laterNight = () => [sfx('nightfall'), sfx('title', TITLE), say('night-again', 0.9)];

/** 先演擊殺，命中之後旁白才說有人出局 */
const fall = (kills, line) => [...kills, say(line, kills[0].at + KILL.hit + 0.6)];

const longDawn = ({ fell, kills }) => [sfx('dawn'), sfx('title', TITLE), ...(fell ? fall(kills, 'dawn-out') : [say('dawn-safe', 1.6)])];

/** 投票結果。先有鼓聲，再公布有沒有人出局 */
const verdict = ({ fell, kills }) => [sfx('reveal'), ...(fell ? fall(kills, 'verdict-out') : [say('verdict-none', LONG_FROM.vote)])];

/** 出局的人已經翻牌，可以帶走一個人。不說角色名稱，因為房主可以改 */
const LAST_SHOT = {
  shot: () => [sfx('beat'), say('shot', 0.4)],
  after: ({ fell, kills }) => (fell ? fall(kills, 'shot-out') : [say('shot-none', 0.4)]),
};

function resultCues({ winners, kills, swaps, times }, long) {
  const who = winners.length > 1 ? 'many' : winners[0] ?? 'none';
  // 多夜玩法的出局早就公布過，結束時也不一定剛投完票
  const list = [sfx('reveal'), say(long ? 'finish' : 'result', 0.1), ...kills];
  for (let i = 1; i <= swaps; i++) list.push(sfx('swap', times.swaps + i * times.swap));
  return [...list, sfx(`win-${winners[0] ?? 'none'}`, times.done + TITLE), say(who, times.done + 1.2), music('village', times.done + 7)];
}

/** 從 prev 走到 next 時要播的聲音，at 是幾秒後。剛打開或中途加入時不補播 */
export function cuesFor(prev, next) {
  if (!prev || !next.speaker) return [];
  if (stageOf(prev) === stageOf(next)) {
    if (next.phase !== 'lobby' || next.people === prev.people) return [];
    return [sfx(next.people > prev.people ? 'join' : 'leave')];
  }
  const late = prev.phase === 'home' && !['lobby', 'deal'].includes(next.phase);
  if (late) return next.phase === 'result' ? [music('village', 1)] : [];
  if (rushing(next)) return [];
  if (LAST_SHOT[next.step?.kind]) return LAST_SHOT[next.step.kind](next.long);
  switch (next.phase) {
    case 'deal': return [sfx('deal'), sfx('title', TITLE), say('deal', 2.2)];
    case 'night':
      if (prev.phase !== 'night' && next.step?.kind === 'tap') return laterNight();
      return NIGHT[next.step?.kind]?.(next.step) ?? [];
    case 'verdict': return verdict(next.long);
    case 'dawn': return next.long ? longDawn(next.long) : [sfx('dawn'), sfx('title', TITLE), say(next.lamps ? 'dawn-lamp' : 'dawn', 1.6)];
    case 'day': return [say('day', 0.3)];
    case 'vote': return [sfx('vote-open', TITLE), say('vote', 1)];
    case 'result': return resultCues(next.result, !!next.long);
    default: return [];
  }
}

/** 倒數提示。夜晚不倒數，才不會催促正在選的人 */
export function countdownFor(p) {
  if (!p.speaker || rushing(p) || p.left === null || !['day', 'vote'].includes(p.phase)) return [];
  const left = p.left / 1000;
  const list = [];
  if (p.phase === 'day' && left > 40) list.push(sfx('hurry', left - 30), say('hurry', left - 29.2));
  for (let s = 5; s >= 1; s--) if (left > s) list.push(sfx('tick', left - s));
  return list;
}

/** 自己操作的聲音能不能播。同桌的夜晚全部安靜，免得聽出誰剛點了 */
export const personalAllowed = (p) => !(p?.together && ['deal', 'night'].includes(p.phase));

/** 音樂要讓給人聲：有人說話、正在通話、旁白時壓低；錄音、開著麥克風時完全安靜，免得被收進去傳給大家 */
export function duckFor(state, narrating) {
  if (state.recording || state.voice?.mic) return 0;
  const talking = Object.values(state.voice?.levels ?? {}).some((v) => v > 0.12);
  if (talking) return 0.22;
  if (narrating) return 0.35;
  return state.video?.active ? 0.5 : 1;
}
