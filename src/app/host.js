// 房主端：把引擎接到「一群玩家」。不知道連線細節，單機和連線共用。
import { createGame, restoreGame } from '../engine/index.js';

const TICK_MS = 250;
export const MAX_PLAYERS = 12;
export const MIN_PLAYERS = 3;

export function createHost({ now, onChange, seed = () => Math.floor(Math.random() * 2 ** 31) }) {
  let game = null;
  let timer = null;

  function stopTimer() { clearInterval(timer); timer = null; }
  function startTimer() {
    stopTimer();
    timer = setInterval(() => { game.tick(now()); onChange(); }, TICK_MS);
  }

  return {
    get running() { return game !== null; },
    start({ players, mode, moon }) {
      game = createGame({
        players: players.map(({ id, name, isBot }) => ({ id, name, isBot: !!isBot })),
        mode, moon, seed: seed(),
      });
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
    viewFor(playerId) { return game ? game.viewFor(playerId, now()) : null; },
    end() { stopTimer(); game = null; onChange(); },
    serialize() { return game ? game.serialize() : null; },
    restore(json) { game = restoreGame(json); startTimer(); onChange(); },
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
    const talking = view.phase === 'day' || view.phase === 'result';
    if (!talking) talkingTime = false;
    if (talking && !view.comms.canVoice) silenced.push(id);
    const fire = view.players.find((p) => p.id === id)?.fire;
    if (fire === 0 || fire === 1) { split = true; fires[fire].push(id); }
  }
  return { voice: talkingTime, video: talkingTime, chat: true, whisper: true, silenced, groups: split ? fires : [] };
}
