// 什麼時候該有什麼聲音。純函式，不碰瀏覽器，方便測試。
//
// 不洩漏身分的關鍵在 publicPart：後面的程式只看得到它挑出來的公開資料，
// 拿不到 view.me、view.prompt、view.reveals，所以聲音不可能因角色而不同。

export function publicPart(state) {
  const { room, view } = state;
  const result = view?.phase === 'result' ? view.result : null;
  return {
    phase: view?.phase ?? (room ? 'lobby' : 'home'),
    step: view?.phase === 'night' && view.step ? { kind: view.step.kind, index: view.step.index, total: view.step.total } : null,
    lamps: view?.players.some((p) => p.lanterns !== null) ?? false, // 新手玩法沒有送燈
    endsAt: view?.endsAt ?? null,
    left: view?.endsAt ? view.endsAt - view.now : null,
    people: room?.players.length ?? 0,
    result: result && { winners: result.winners, out: result.out.length, swaps: result.swaps?.length ?? 0 },
    together: !!room?.together,
    speaker: !room?.together || room.hostId === room.me, // 同桌時只有房主的裝置播放
  };
}

export const stageOf = (p) => (p.step ? `${p.phase}:${p.step.index}:${p.step.kind}` : p.phase);

const MUSIC = { home: 'village', lobby: 'village', deal: 'night', night: 'night', dawn: null, day: 'day', vote: 'vote', result: null };

/** 這個階段的背景音樂。結果畫面先安靜，揭曉完再由 cue 接回村莊音樂 */
export const musicFor = (p) => (p.speaker ? MUSIC[p.phase] ?? null : null);

const sfx = (name, at = 0) => ({ type: 'sfx', name, at });
const say = (name, at = 0) => ({ type: 'say', name, at });
const music = (name, at = 0) => ({ type: 'music', name, at });

/** 過場大字開始落下的秒數，見 src/ui 的過場動畫。玩家可能提早跳過，所以旁白不等過場播完 */
const TITLE = 0.12;

const NIGHT = {
  open: () => [sfx('nightfall'), sfx('title', TITLE), say('open', 0.9)],
  tap: ({ index, total }) => [sfx('beat'), say(total === 3 && index === 2 ? 'tap-lamp' : index ? 'tap-more' : 'tap', 0.35)],
  vision: () => [sfx('vision'), say('look', 0.7)],
};

/** 揭曉的秒數。要和 src/ui 的 results() 與 SWAP_MS 一致，否則旁白會比畫面早說出誰贏；測試有檢查 */
export const REVEAL = { out: 2.2, swaps: 4.8, done: 6.9, swap: 1.7 };

function resultCues({ winners, out, swaps }) {
  const end = REVEAL.done + swaps * REVEAL.swap;
  const who = winners.length > 1 ? 'many' : winners[0] ?? 'none';
  const list = [sfx('reveal'), say('result', 0.1)];
  if (out) list.push(sfx('out', REVEAL.out));
  for (let i = 1; i <= swaps; i++) list.push(sfx('swap', REVEAL.swaps + i * REVEAL.swap));
  return [...list, sfx(`win-${winners[0] ?? 'none'}`, end + TITLE), say(who, end + 1.2), music('village', end + 7)];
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
  switch (next.phase) {
    case 'deal': return [sfx('deal'), sfx('title', TITLE), say('deal', 2.2)];
    case 'night': return NIGHT[next.step?.kind]?.(next.step) ?? [];
    case 'dawn': return [sfx('dawn'), sfx('title', TITLE), say(next.lamps ? 'dawn-lamp' : 'dawn', 1.6)];
    case 'day': return [say('day', 0.3)];
    case 'vote': return [sfx('vote-open', TITLE), say('vote', 1)];
    case 'result': return resultCues(next.result);
    default: return [];
  }
}

/** 倒數提示。夜晚不倒數，才不會催促正在選的人 */
export function countdownFor(p) {
  if (!p.speaker || p.left === null || !['day', 'vote'].includes(p.phase)) return [];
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
