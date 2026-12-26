// 整合：把引擎、連線、介面、引導接起來。
import '../art/theme.css';
import '../ui/ui.css';
import '../guide/guide.css';
import { createUI } from '../ui/index.js';
import { startPractice } from '../guide/index.js';
import * as net from '../net/index.js';
import { createStore } from '../shared/emitter.js';
import { createHost, commsFrom, MAX_PLAYERS, MIN_PLAYERS } from './host.js';

const SOLO_BOTS = 4;
const BOT_NAMES = ['阿柴', '小鹿', '麥子', '石頭', '杏仁', '阿燈', '鈴鐺', '栗子', '霧霧', '豆豆', '松果', '青苔'];
const SETTINGS_KEY = 'eclipse-village:profile';

const params = new URLSearchParams(location.search);
// ?peer=host:port 讓測試使用本機的牽線伺服器
const peerOptions = params.has('peer') ? {
  host: params.get('peer').split(':')[0],
  port: Number(params.get('peer').split(':')[1]),
  path: '/', secure: false,
} : undefined;

const store = createStore({
  room: null,
  view: null,
  lobbyLog: [],
  voice: { mic: false, denied: false, levels: {} },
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
const setup = { mode: undefined, moon: 'random', together: false };

function loadProfile() {
  try { return JSON.parse(localStorage.getItem(SETTINGS_KEY)) ?? { name: '' }; } catch { return { name: '' }; }
}
function saveProfile(name) {
  const profile = { ...store.get().profile, name };
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(profile)); } catch { /* 無痕模式 */ }
  store.set({ profile });
}

const fail = (error) => store.set({ net: { status: 'idle', error: String(error?.message ?? error) } });
const roster = () => solo ?? room?.players ?? [];
const nextBotName = () => BOT_NAMES.find((name) => !roster().some((p) => p.name === name)) ?? '村民';

function describeRoom() {
  if (solo) return { code: null, me: solo[0].id, hostId: solo[0].id, players: solo.map((p) => ({ ...p, connected: true })), ...setup };
  if (!room) return null;
  return {
    code: room.code,
    me: typeof room.me === 'string' ? room.me : room.me.id,
    hostId: room.players.find((p) => p.isHost)?.id,
    players: room.players.map((p) => ({ id: p.id, name: p.name, isBot: !!p.isBot, connected: p.online })),
    invite: net.inviteLink(room.code),
    ...setup,
  };
}
const refreshRoom = () => store.set({ room: describeRoom() });

function onHostChange() {
  if (!host) return;
  if (solo) { store.set({ view: host.viewFor(solo[0].id) }); return; }
  const comms = JSON.stringify(commsFrom(host, room.players, setup));
  if (host.running && comms !== lastComms) { lastComms = comms; room.setComms(JSON.parse(comms)); }
  room.pushViews();
}

function makeHost(now) { host = createHost({ now, onChange: onHostChange }); }

function begin() {
  if (!host) return;
  const players = roster();
  if (players.length < MIN_PLAYERS) return;
  room?.setLocked(true);
  host.start({ players, mode: setup.mode, moon: setup.moon });
}

function startSolo() {
  leave();
  const name = store.get().profile.name || '你';
  solo = [{ id: 'me', name, isBot: false }];
  for (let i = 0; i < SOLO_BOTS; i++) solo.push({ id: `bot${i}`, name: nextBotName(), isBot: true });
  makeHost(() => Date.now());
  refreshRoom();
  begin();
}

async function enter(connect, name) {
  leave();
  if (name) saveProfile(name);
  store.set({ net: { status: 'connecting' } });
  try {
    room = await connect();
  } catch (error) { fail(error); return; }
  wireRoom();
  store.set({ net: { status: 'online' } });
  refreshRoom();
}

function wireRoom() {
  room.on('players', refreshRoom);
  room.on('view', (view) => store.set({ view }));
  room.on('chat', (entry) => store.set((s) => ({ lobbyLog: [...s.lobbyLog, entry].slice(-100) })));
  room.on('clip', (clip) => { clips.set(clip.clipId, clip); });
  room.on('status', (status) => store.set({ net: { status } }));
  room.on('closed', (reason) => { leave(); if (reason) fail(reason); });
  room.voice.on('speaking', (levels) => store.set((s) => ({ voice: { ...s.voice, levels } })));
  if (room.isHost) {
    makeHost(() => room.now());
    room.onAction((id, action) => host.act(id, action));
    room.setViewProvider((id) => host.viewFor(id));
  }
}

function leave() {
  host?.dispose(); host = null;
  const old = room; room = null; solo = null; lastComms = '';
  old?.leave();
  clips.clear();
  store.set({ room: null, view: null, lobbyLog: [], voice: { mic: false, denied: false, levels: {} }, recording: false, net: { status: 'idle' } });
}

const act = (action) => (solo ? host.act(solo[0].id, action) : room?.sendAction(action));

async function setMic(on) {
  if (!room) return;
  try {
    if (on) { await room.voice.join(); room.voice.setMuted(false); } else room.voice.setMuted(true);
    store.set((s) => ({ voice: { ...s.voice, mic: on, denied: false } }));
  } catch {
    store.set((s) => ({ voice: { ...s.voice, mic: false, denied: true } }));
  }
}

const handlers = {
  solo: ({ name }) => { if (name) saveProfile(name); startSolo(); },
  create: ({ name }) => enter(() => net.createRoom({ name, peerOptions }), name),
  join: ({ name, code }) => enter(() => net.joinRoom({ name, code, peerOptions }), name),
  leave,
  addBot() {
    if (roster().length >= MAX_PLAYERS) return;
    room?.addBot({ name: nextBotName() });
  },
  removeBot: ({ id }) => room?.removePlayer(id),
  settings({ type, ...patch }) { 
    Object.assign(setup, patch);
    if (room?.isHost) room.setComms({ voice: !setup.together, chat: true, whisper: true, silenced: [], groups: [] });
    refreshRoom();
   },
  start: begin,
  again: () => {
    if (!host) return;
    if (solo) begin(); else { host.end(); room.setLocked(false); }
  },
  act: ({ action }) => act(action),
  mic: ({ on }) => setMic(on),
  chat: ({ text }) => (store.get().view ? act({ type: 'say', text }) : room?.sendChat({ text })),
  whisper: ({ to, text }) => act({ type: 'whisper', to, text }),
  async clipStart() {
    try {
      recorder.current = net.createClipRecorder();
      await recorder.current.start();
      store.set({ recording: true });
    } catch { store.set((s) => ({ recording: false, voice: { ...s.voice, denied: true } })); }
  },
  async clipStop({ to }) {
    if (!store.get().recording) return;
    store.set({ recording: false });
    const clip = await recorder.current.stop();
    clips.set(clip.clipId, clip);
    if (solo) { host.act(solo[0].id, { type: 'clip', clipId: clip.clipId, ms: clip.ms, to }); return; }
    await room.sendClip(clip, { to });
    if (store.get().view) act({ type: 'clip', clipId: clip.clipId, ms: clip.ms, to });
  },
  playClip({ clipId }) { const clip = clips.get(clipId); if (clip) net.createClipRecorder().play(clip); },
  guide: () => startPractice({ mount: document.getElementById('guide'), onDone() {} }),
};

function dispatch(event) {
  const handler = handlers[event.type];
  if (!handler) throw new Error(`未知事件：${event.type}`);
  Promise.resolve(handler(event)).catch(fail);
}

const ui = createUI({ root: document.getElementById('ui'), dispatch });
store.subscribe((state) => ui.render(state));

if (params.has('debug')) window.__game = { store, dispatch, get host() { return host; } };
