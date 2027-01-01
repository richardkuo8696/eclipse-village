// 整合：把引擎、連線、介面、引導接起來。
import '../art/theme.css';
import '../ui/ui.css';
import '../guide/guide.css';
import { createUI } from '../ui/index.js';
import { startPractice } from '../guide/index.js';
import * as net from '../net/index.js';
import { createAudio } from '../audio/index.js';
import { watchForUpdate } from './update.js';
import { createStore } from '../shared/emitter.js';
import { DEFAULT_MODE, MAX_PLAYERS, MIN_PLAYERS, MODES, suggestedSize } from '../engine/index.js';
import { cleanRoleNames, setRoleNames } from '../shared/roles.js';
import { botEffect, cleanEffect } from '../shared/effects.js';
import { createHost, commsFrom } from './host.js';

const SOLO_MINUTES = [3, 5]; // 自己玩可選的討論時間，預設 5 分鐘
const BOT_NAMES = ['阿柴', '小鹿', '麥子', '石頭', '杏仁', '阿燈', '鈴鐺', '栗子', '霧霧', '豆豆', '松果', '青苔'];
const SETTINGS_KEY = 'eclipse-village:profile';
const LESSON_KEY = 'eclipse-village:lesson-done';

const params = new URLSearchParams(location.search);
// ?peer=host:port 讓測試使用本機的牽線伺服器
const peerOptions = params.has('peer') ? {
  host: params.get('peer').split(':')[0],
  port: Number(params.get('peer').split(':')[1]),
  path: '/', secure: false, config: { iceServers: [] },
} : params.has('relay') ? { config: { iceTransportPolicy: 'relay' } } // ?relay 強制繞道轉接主機，檢查它還能不能用
  : undefined;

const noVideo = () => ({ active: false, denied: false, self: null, streams: {} });

const audio = createAudio();

const store = createStore({
  sound: audio.settings,
  room: null,
  view: null,
  lobbyLog: [],
  voice: { mic: false, denied: false, levels: {} },
  video: noVideo(),
  recording: false,
  net: { status: 'idle' },
  profile: loadProfile(),
  inviteCode: net.codeFromUrl(),
});

let room = null;        // 連線房間；單機時為 null
let host = null;        // 只有房主或單機才有
let solo = null;        // 單機玩家名單
let lastComms = '';
const clips = new Map();
const recorder = { current: null };
const setup = { mode: DEFAULT_MODE, moon: 'random', together: false, roleNames: cleanRoleNames(store.get().profile.roleNames) };

function loadProfile() {
  try { return JSON.parse(localStorage.getItem(SETTINGS_KEY)) ?? { name: '' }; } catch { return { name: '' }; }
}
function saveProfile(patch) {
  const profile = { ...store.get().profile, ...patch };
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(profile)); } catch { /* 無痕模式 */ }
  store.set({ profile });
}

const myEffect = () => cleanEffect(store.get().profile.fx);
const errorText = (error) => net.ERROR_TEXT?.[error?.code ?? error] ?? String(error?.message ?? error);
const fail = (error) => store.set((s) => ({ net: { status: room ? s.net.status : 'idle', error: errorText(error), at: Date.now() } }));
const roster = () => solo ?? room?.players ?? [];
const nextBotName = () => BOT_NAMES.find((name) => !roster().some((p) => p.name === name)) ?? '村民';

function describeRoom() {
  if (solo) return { code: null, me: solo[0].id, hostId: solo[0].id, players: solo.map((p) => ({ ...p, connected: true })), ...setup, mode: soloMode() };
  if (!room?.me) return null; // 剛連上、還沒拿到自己的座位
  return {
    code: room.code,
    me: room.id, // 剛加入時玩家名單還沒到，room.me 可能是 null
    hostId: room.players.find((p) => p.isHost)?.id,
    players: room.players.map((p) => ({ id: p.id, name: p.name, isBot: !!p.isBot, connected: p.online, camera: !!p.camera, fx: cleanEffect(p.profile?.fx) })),
    invite: net.inviteLink(room.code),
    ...setup,
    ...room.settings,
  };
}
function refreshRoom() {
  const next = describeRoom();
  setRoleNames(next?.roleNames ?? setup.roleNames);
  store.set({ room: next });
}

function onHostChange() {
  if (!host) return;
  if (solo) {
    const view = host.viewFor(solo[0].id);
    if (view?.phase === 'result') finishLesson();
    store.set({ view });
    return;
  }
  const comms = JSON.stringify(commsFrom(host, room.players));
  if (host.running && comms !== lastComms) { lastComms = comms; room.setComms(JSON.parse(comms)); }
  room.pushViews();
  saveSoon();
}

// 房主重新整理後能接續，每秒最多存一次
let savedAt = 0;
function saveSoon() {
  if (Date.now() - savedAt < 1000) return;
  savedAt = Date.now();
  room.saveState(host.serialize());
}

function makeHost(now) { host = createHost({ now, onChange: onHostChange }); }

function begin() {
  if (!host) return;
  const players = roster();
  if (players.length < MIN_PLAYERS) return;
  room?.setLocked(true);
  const pacing = solo ? { pace: 'wait', talk: soloMode() === 'blitz' ? 60 : soloMinutes() * 60, lesson: lessonDone() ? undefined : solo[0].id } : { pace: 'timed' };
  host.start({ players, mode: solo ? soloMode() : setup.mode, moon: solo ? 'random' : setup.moon, ...pacing });
}

// 這台裝置第一次「自己玩」會邊玩邊教，玩到結果才算學完
let learned = false;
function lessonDone() {
  try { return learned || localStorage.getItem(LESSON_KEY) !== null; } catch { return learned; }
}
function finishLesson() {
  if (learned) return;
  learned = true;
  try { localStorage.setItem(LESSON_KEY, '1'); } catch { /* 無痕模式：這次開著的期間記得就好 */ }
}

function soloMinutes() {
  const { minutes } = store.get().profile;
  return SOLO_MINUTES.includes(minutes) ? minutes : 5;
}

// 自己玩的玩法記在這台裝置。第一局教學固定用預設玩法
function soloMode() {
  const { mode } = store.get().profile;
  return lessonDone() && Object.hasOwn(MODES, mode ?? '') ? mode : DEFAULT_MODE;
}

function startSolo() {
  leave();
  const name = store.get().profile.name || '你';
  solo = [{ id: 'me', name, isBot: false, fx: myEffect() }];
  for (let i = 1; i < suggestedSize(1, soloMode()); i++) solo.push({ id: `bot${i}`, name: nextBotName(), isBot: true, fx: botEffect(i) });
  makeHost(() => Date.now());
  refreshRoom();
  begin();
}

async function enter(connect, name) {
  leave();
  if (name) saveProfile({ name });
  store.set({ net: { status: 'connecting' } });
  try {
    room = await connect();
  } catch (error) { fail(error); return; }
  if (!room) { store.set({ net: { status: 'idle' } }); return; }
  wireRoom();
  store.set({ net: { status: 'connected' } });
  if (room.isHost) forgetInvite();
  refreshRoom();
  if (room.view) store.set({ view: room.view });
  listen();
}

// 自己開了房，網址上朋友的舊房號就拿掉，免得之後又被帶去加入那個房間
function forgetInvite() {
  const url = new URL(location.href);
  url.hash = '';
  url.searchParams.delete('room');
  window.history.replaceState(null, '', url);
  store.set({ inviteCode: null });
}
addEventListener('hashchange', () => store.set({ inviteCode: net.codeFromUrl() }));

// 沒開麥克風的人也要聽得到別人。同桌時大家就在旁邊，不需要。
function listen() {
  if (room && !room.settings.together && !room.voice.joined) room.voice.join({ mic: false });
}

function wireRoom() {
  room.on('players', () => {
    host?.syncOnline(room.players);
    refreshRoom();
    if (room?.view && !store.get().view) store.set({ view: room.view });
  });
  // 重新整理後，畫面可能比名單早到；兩個一起更新，介面才不會少了房間資料。
  room.on('view', (view) => { const next = describeRoom(); if (next) store.set({ view, room: next }); });
  room.on('chat', (entry) => store.set((s) => ({ lobbyLog: [...s.lobbyLog, entry].slice(-100) })));
  room.on('settings', () => { refreshRoom(); listen(); });
  room.on('status', (status) => store.set({ net: { status } }));
  room.on('closed', (reason) => { leave(); if (reason) fail(reason); });
  room.voice.on('speaking', (levels) => store.set((s) => ({ voice: { ...s.voice, levels } })));
  room.voice.on('state', ({ joined, mic, muted }) => store.set((s) => ({ voice: { ...s.voice, mic: joined && mic && !muted } })));
  const unreachable = new Set();
  room.voice.on('peers', (peers) => {
    for (const [id, state] of Object.entries(peers)) {
      if (state === 'connected') unreachable.delete(id);
      if (state !== 'failed' || unreachable.has(id)) continue;
      unreachable.add(id);
      const name = room?.players.find((p) => p.id === id)?.name;
      if (name) fail(`和${name}的語音接不通，可以改用打字或錄音`);
    }
  });
  room.voice.on('blocked', () => addEventListener('pointerdown', () => room?.voice.resume(), { once: true }));
  const refreshVideo = () => store.set((s) => ({
    video: { ...s.video, active: room.video.active, self: room.video.self, streams: room.video.streams },
  }));
  room.video.on('streams', refreshVideo);
  room.video.on('state', refreshVideo);
  if (room.isHost) {
    if (room.appState) Object.assign(setup, room.settings); else room.setSettings(setup);
    makeHost(() => room.now());
    room.onAction((id, action) => host.act(id, action));
    room.setViewProvider((id) => host.viewFor(id));
    if (room.appState) host.restore(room.appState);
  }
}

function leave() {
  host?.dispose(); host = null;
  const old = room; room = null; solo = null; lastComms = '';
  old?.leave();
  clips.clear();
  recorder.current?.cancel(); recorder.current = null;
  store.set({ room: null, view: null, lobbyLog: [], voice: { mic: false, denied: false, levels: {} }, video: noVideo(), recording: false, net: { status: 'idle' } });
}

const act = (action) => (solo ? host.act(solo[0].id, action) : room?.sendAction(action));

// 連線層失敗時回傳 { ok: false, error }，不丟例外；沒有麥克風權限時仍可收聽。
async function setMic(on) {
  if (!room) return;
  let denied = false;
  if (on) {
    const joined = await room.voice.join();
    if (joined.error === 'left') return; // 等授權時已經離開或改成同桌
    denied = !joined.ok || joined.mic === false;
    if (denied) fail(joined.error);
  }
  room?.voice.setMuted(!on || denied);
  store.set((s) => ({ voice: { ...s.voice, denied } }));
}

async function setCamera(on) {
  if (!room) return;
  const started = on ? await room.video.start() : (room.video.stop(), { ok: true });
  if (started.error === 'left') return;
  if (!started.ok) fail(started.error);
  store.set((s) => ({ video: { ...s.video, denied: !started.ok } }));
}

const handlers = {
  solo: ({ name, minutes, mode }) => {
    if (name) saveProfile({ name });
    if (SOLO_MINUTES.includes(minutes)) saveProfile({ minutes });
    if (Object.hasOwn(MODES, mode ?? '')) saveProfile({ mode });
    startSolo();
  },
  create: ({ name }) => enter(() => net.createRoom({ name, profile: { fx: myEffect() }, peerOptions }), name),
  join: ({ name, code }) => enter(() => net.joinRoom({ name, code, profile: { fx: myEffect() }, peerOptions }), name),
  leave,
  retry: () => room?.retry(),
  addBot() {
    if (roster().length >= MAX_PLAYERS) return;
    room?.addBot({ name: nextBotName(), profile: { fx: botEffect(roster().length) } });
  },
  removeBot: ({ id }) => room?.removePlayer(id),
  settings({ type, ...patch }) {
    Object.assign(setup, patch);
    if (room?.isHost) room.setSettings(setup);
    refreshRoom();
  },
  // 房主自訂角色稱呼：記在這台裝置，下次開房自動套用，並同步給同房間的人
  roleNames({ names }) {
    const roleNames = cleanRoleNames(names);
    saveProfile({ roleNames });
    handlers.settings({ roleNames });
  },
  // 個人特效：記在這台裝置，房間裡的人馬上看得到
  effect({ id }) {
    const fx = cleanEffect(id);
    saveProfile({ fx });
    if (solo) solo[0].fx = fx;
    room?.setProfile({ profile: { fx } });
    refreshRoom();
  },
  start: begin,
  again: () => {
    if (!host) return;
    if (solo) begin(); else { host.end(); room.setLocked(false); }
  },
  act: ({ action }) => act(action),
  mic: ({ on }) => setMic(on),
  camera: ({ on }) => setCamera(on),
  flipCamera: () => room?.video.flip(),
  chat: ({ text }) => (store.get().view ? act({ type: 'say', text }) : room?.sendChat({ text })),
  whisper: ({ to, text }) => act({ type: 'whisper', to, text }),
  async clipStart() {
    const mine = recorder.current = net.createClipRecorder();
    try {
      await mine.start();
      if (recorder.current === mine) store.set({ recording: true });
    } catch (error) { fail(error); store.set((s) => ({ recording: false, voice: { ...s.voice, denied: true } })); }
  },
  async clipStop({ to }) {
    const mine = recorder.current;
    recorder.current = null;
    if (!mine) return;
    // 還在等麥克風授權就放開：取消，否則會在背景一直錄。
    if (!store.get().recording) { mine.cancel(); return; }
    store.set({ recording: false });
    const clip = await mine.stop();
    if (!clip) return; // 錄不到半秒
    if (solo) {
      clips.set(clip.clipId, clip);
      host.act(solo[0].id, { type: 'clip', clipId: clip.clipId, ms: clip.ms, to });
    } else await room.sendClip(clip, { to }); // 連線層會先問引擎能不能送
  },
  playClip({ clipId }) { const clip = (room?.clips ?? clips).get(clipId); if (clip) net.createClipRecorder().play(clip); },
  sound: ({ type, ...patch }) => audio.set(patch),
  sfx: ({ name }) => audio.play(name),
  demo: ({ name }) => audio.demo(name), // 教學動畫的旁白與音效
  guide: () => startPractice({ mount: document.getElementById('guide'), onDone() {} }),
};

function dispatch(event) {
  const handler = handlers[event.type];
  if (!handler) throw new Error(`未知事件：${event.type}`);
  Promise.resolve(handler(event)).catch(fail);
}

setRoleNames(setup.roleNames);
const ui = createUI({ root: document.getElementById('ui'), dispatch });
store.subscribe((state) => ui.render(state));
store.subscribe(audio.update);
audio.on('narrating', (on) => { if (room) room.voice.narration = on ? 0.15 : 0; });
audio.on('settings', (sound) => store.set({ sound }));

enter(() => net.restoreRoom({ peerOptions })); // 重新整理後回到原本的房間

watchForUpdate({ idle: () => !room && !solo && store.get().net.status !== 'connecting' });

if (params.has('debug')) window.__game = { store, dispatch, get host() { return host; } };
