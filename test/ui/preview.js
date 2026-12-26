// 不用連線與引擎就能看每個畫面：preview.html?phase=day&n=8
import '../../src/art/theme.css';
import '../../src/ui/ui.css';
import '../../src/guide/guide.css';
import { createUI } from '../../src/ui/index.js';
import LONG from '../../src/engine/samples-long.json';

const NAMES = ['Richard', '阿柴', '小鹿', '麥子', '石頭', '杏仁', '阿燈', '鈴鐺', '栗子', '霧霧', '豆豆', '松果'];
const DECK = ['werewolf', 'hushwolf', 'seer', 'thief', 'trickster', 'drunk', 'insomniac', 'hunter', 'villager', 'scapegoat', 'bellringer', 'alchemist', 'rooster', 'mayor', 'minion'];

export function sample(phase, n, patch = {}) {
  const ids = Array.from({ length: n }, (_, i) => `u${i}`);
  const room = { code: 'K7QM', me: 'u0', hostId: 'u0', invite: 'https://example.com/#K7QM', mode: undefined, moon: 'random', together: false, ...(patch.table ? { together: true } : {}), players: ids.map((id, i) => ({ id, name: NAMES[i], isBot: i > 4, connected: true })) };
  const state = { room, view: null, lobbyLog: [], voice: { mic: true, denied: false, levels: {} }, video: { active: false, self: null, streams: {} }, recording: false, sound: { on: true, musicOn: true, music: 0.6, sfx: 0.8, voice: 1 }, net: { status: 'online' }, profile: { name: '' } };
  if (phase === 'home') return { ...state, room: null, net: { status: 'idle' }, ...patch };
  if (phase === 'lobby') return { ...state, ...patch };
  const deck = DECK.slice(0, n + 3);
  const now = Date.now();
  const day = phase === 'day';
  const targets = ids.slice(1).map((id) => `p:${id}`);
  const kind = patch.kind ?? 'tap';
  state.view = {
    phase, now, endsAt: now + { deal: 8000, night: 9000, dawn: 6000, day: 118000, vote: 21000 }[phase], mode: 'classic', moon: 'mirror',
    step: phase === 'night' ? { index: 1, total: 3, kind } : null,
    me: { id: 'u0', role: 'seer', team: 'village', truth: { role: 'seer' } }, deck,
    players: ids.map((id, i) => ({ id, name: NAMES[i], isBot: i > 4, known: null, claim: day && i === 2 ? 'hunter' : null, lanterns: day ? [0, 2, 0, 1][i] ?? 0 : 0, point: day && i === 1 ? 'u3' : null, silenced: day && i === 4, ready: day && i === 3, voted: phase === 'vote' && i % 2 === 1, fire: null })),
    pool: [0, 1, 2].map((i) => ({ target: `c:${i}`, known: null, open: false })),
    prompt: phase === 'night' && kind === 'tap' ? { ability: 'see', targets: [...targets, 'c:0', 'c:1', 'c:2'], min: 1, max: 1, canSkip: true, done: false } : phase === 'vote' ? { ability: 'vote', targets: [...targets, 'peace'], min: 1, max: 1, canSkip: false, done: false } : null,
    reveals: [{ step: 2, kind: 'see', targets: ['p:u2'], roles: { 'p:u2': 'werewolf' }, role: 'werewolf' }],
    comms: { canText: true, canVoice: true, audience: ids, whispersLeft: 1 },
    log: day ? [{ id: 1, at: now, from: 'u2', kind: 'claim', role: 'hunter' }, { id: 2, at: now, from: 'u1', kind: 'say', text: '麥子昨晚怪怪的' }, { id: 3, at: now, from: 'u5', kind: 'say', text: '我是好人！' }] : [],
    result: phase === 'result' ? { winners: ['village'], out: ['u1'], votes: Object.fromEntries(ids.map((id, i) => [id, i === 1 ? 'p:u3' : 'p:u1'])), final: Object.fromEntries(ids.map((id, i) => [id, deck[(i + 3) % deck.length]])), pool: deck.slice(-3), swaps: [{ by: 'u4', a: 'p:u1', b: 'p:u2' }], scores: { u0: 2, u2: 1 }, awards: [] } : null,
  };
  if (state.view.result) Object.assign(state.view.result.final, { u1: 'werewolf', u2: 'seer' });
  if (day) state.voice.levels = { u3: 0.5 };
  return { ...state, ...patch };
}

/** 多夜玩法用引擎產生的樣本：preview.html?long=day。from 是前一段，兩段接著演就看得到出局 */
export function longSample(name, table) {
  const view = structuredClone(LONG[name].view ?? LONG[name]);
  const at = Date.now() - view.now;
  view.now += at; view.since += at; if (view.endsAt) view.endsAt += at;
  const base = sample('lobby', 3);
  base.room.players = view.players.map((p) => ({ ...p, connected: true }));
  Object.assign(base.room, { me: view.me.id, hostId: view.me.id, mode: 'long', together: !!table });
  return { ...base, view };
}

const q = new URLSearchParams(location.search);
const events = [];
let now = null;
const ui = createUI({ root: document.getElementById('ui'), dispatch: (e) => { events.push(e); if (e.type === 'effect' && now) ui.render(now = { ...now, profile: { ...now.profile, fx: e.id }, room: now.room && { ...now.room, players: now.room.players.map((p) => (p.id === now.room.me ? { ...p, fx: e.id } : p)) } }); console.info('dispatch', JSON.stringify(e)); } });
const show = (phase, patch, n = +(q.get('n') ?? 8)) => ui.render(now = sample(phase, n, patch));
if (q.has('long')) {
  if (q.has('from')) ui.render(longSample(q.get('from'), q.has('table')));
  ui.render(longSample(q.get('long'), q.has('table')));
} else show(q.get('phase') ?? 'home', { kind: q.get('kind') ?? undefined, table: q.has('table') });
window.__ui = { ui, show, events, sample, longSample };
