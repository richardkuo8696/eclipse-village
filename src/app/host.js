// 房主端：把引擎接到「一群玩家」。不知道連線細節，單機和連線共用。
import { createGame, restoreGame, MODES, DEFAULT_MODE } from '../engine/index.js';

const TICK_MS = 250;

// 選好的模式若不適合目前人數，改用預設模式，避免開局失敗。
export function fitMode(mode, count) {
  const rule = MODES[mode];
  return rule && count >= (rule.minPlayers ?? 0) && count <= (rule.maxPlayers ?? Infinity) ? mode : DEFAULT_MODE;
}

export function createHost({ now, onChange, seed = () => Math.floor(Math.random() * 2 ** 31) }) {
  let game = null;
  let scores = {};           // 同一個房間連續玩時累計
  const away = new Set();    // 斷線、由電腦代打的真人
  let timer = null;
  let watcher = null;

  function stopTimer() { clearInterval(timer); timer = null; }
  function step() {
    game.tick(now());
    const result = game.viewFor(watcher, now())?.result;
    if (result) scores = result.scores;
    onChange();
  }
  function startTimer() {
    stopTimer();
    timer = setInterval(step, TICK_MS);
  }

  return {
    get running() { return game !== null; },
    // pace：'timed' 有倒數；'wait' 等真人做完才往下。talk：討論幾秒。lesson：正在上第一課的玩家代號
    start({ players, mode, moon, pace = 'timed', talk, lesson }) {
      game = createGame({
        players: players.map(({ id, name, isBot }) => ({ id, name, isBot: !!isBot })),
        mode: fitMode(mode, players.length), moon, scores, seed: seed(), pace, talk, lesson,
      });
      away.clear();
      watcher = players[0].id;
      game.start(now());
      startTimer();
      onChange();
    },
    act(playerId, action) {
      if (!game) return { ok: false, error: 'no-game' };
      const result = game.act(playerId, action, now());
      onChange();
      return result;
    },
    // 真人斷線就由電腦代打，回來後交還
    syncOnline(players) {
      if (!game) return;
      for (const { id, isBot, online } of players) {
        if (isBot || online === !away.has(id)) continue;
        if (online) away.delete(id); else away.add(id);
        game.setBot(id, !online, now());
      }
    },
    viewFor(playerId) { return game ? game.viewFor(playerId, now()) : null; },
    end() { stopTimer(); game = null; onChange(); },
    serialize() { return game ? { game: game.serialize(), scores, watcher, away: [...away] } : null; },
    restore(saved) {
      game = restoreGame(saved.game);
      scores = saved.scores;
      watcher = saved.watcher;
      saved.away.forEach((id) => away.add(id));
      startTimer();
      onChange();
    },
    dispose() { stopTimer(); game = null; },
  };
}

// 由目前的畫面推出誰可以說話、誰聽得到誰。
// 同桌時的通話開關由連線層處理（預設關閉，仍可手動開啟）。
export function commsFrom(host, players) {
  const silenced = [];
  const fires = [[], []];
  let talkingTime = true;
  let split = false;
  for (const { id } of players) {
    const view = host.viewFor(id);
    if (!view) continue;
    const talking = ['day', 'verdict', 'result'].includes(view.phase);
    if (!talking) talkingTime = false;
    if (talking && !view.comms.canVoice) silenced.push(id);
    const fire = view.players.find((p) => p.id === id)?.fire;
    if (fire === 0 || fire === 1) { split = true; fires[fire].push(id); }
  }
  return { voice: talkingTime, video: talkingTime, chat: true, whisper: true, silenced, groups: split ? fires : [] };
}
