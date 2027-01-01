// 房間：房主的瀏覽器是裁判，其他人只和房主交換資料。
//
// 玩家身分靠一組只有本人和房主知道的 token 認定，不靠連線。
// 所以斷線、換網路、重新整理頁面之後，都能坐回原本的位子。
import {
  Emitter, NetError, cleanName, cleanText, newCode, normalizeCode, randomString,
  readStore, sleep, smallObject, writeStore,
} from './util.js';
import { OPEN_COMMS, normalizeComms, sameGroup } from './comms.js';
import { Signal } from './signal.js';
import { Voice } from './voice.js';
import { MAX_CAMERAS, Video } from './video.js';

const PROTOCOL = 1;
const MAX_PLAYERS = 12;
const HEARTBEAT = 2000;
const DEAD_AFTER = 8000;
const LOBBY_GRACE = 60000;     // 大廳裡斷線超過這個時間就讓出位子
const GIVE_UP_AFTER = 120000;  // 自動重連最多試這麼久，之後要玩家自己按重試
const MAX_FRAME = 400000;
const MAX_CLIP = 300000;
const MAX_CLIP_MS = 16000;
const KEEP_CLIPS = 12;
const KEEP_CHAT = 100;
const SESSION_KEY = 'eclipse-village:session';
const SESSION_TTL = 3 * 3600 * 1000;
const FINAL = ['removed', 'version', 'in-progress', 'full'];
const BOT_NAMES = ['阿禾', '小滿', '石頭', '九月', '豆子', '阿嵐', '松子', '霜霜', '老麥', '米粒', '阿燈', '青苔'];

const hostPeerId = (code) => `eclipse-village-${PROTOCOL}-${code}`;
const seatKey = (code) => `eclipse-village:seat:${code}`;
const pause = (ms, signal) => new Promise((resolve) => {
  const timer = setTimeout(resolve, ms);
  signal?.(() => { clearTimeout(timer); resolve(); });
});

/** 一條資料通道。內容一律是 JSON 字串，由 PeerJS 負責切塊。 */
class Link {
  lastSeen = Date.now();
  dead = false;

  constructor(conn, onMessage, onDown) {
    this.conn = conn;
    this.onDown = onDown;
    conn.on('data', (raw) => {
      if (this.dead || typeof raw !== 'string' || raw.length > MAX_FRAME) return;
      this.lastSeen = Date.now();
      let msg;
      try { msg = JSON.parse(raw); } catch { return; }
      if (msg && typeof msg === 'object') onMessage(msg);
    });
    conn.on('close', () => this.down());
    conn.on('error', () => this.down());
  }

  send(msg) {
    if (this.dead || !this.conn.open) return false;
    try { this.conn.send(JSON.stringify(msg)); return true; } catch { return false; }
  }

  down() {
    if (this.dead) return;
    this.dead = true;
    try { this.conn.close(); } catch { /* 已經關了 */ }
    this.onDown?.();
  }
}

/** 房主和來賓共用的部分。 */
class Room extends Emitter {
  code; id; signal;
  players = [];
  settings = {};
  comms = normalizeComms(OPEN_COMMS);
  view = null;
  locked = false;
  messages = [];
  clips = new Map();
  status = 'connecting';
  error = null;
  #ticker; #lastTick = Date.now(); #wakeLock;

  constructor() {
    super();
    this.voice = new Voice(this);
    this.video = new Video(this);
    this.#ticker = setInterval(() => {
      const now = Date.now();
      // 手機切到背景時計時器會停。醒來後先給大家一次機會，不要立刻判定斷線。
      const slept = now - this.#lastTick > 4000;
      this.#lastTick = now;
      this.tick(now, slept);
    }, 1000);
    this.onVisible = () => { if (document.visibilityState === 'visible') { this.#keepAwake(); this.wake(); } };
    this.onHide = () => this.goodbye();
    document.addEventListener('visibilitychange', this.onVisible);
    addEventListener('pagehide', this.onHide);
    this.#keepAwake();
  }

  get me() { return this.players.find((p) => p.id === this.id) ?? null; }
  get hostId() { return this.players.find((p) => p.isHost)?.id ?? null; }

  setStatus(status, error) {
    if (this.status === status || this.status === 'closed') return;
    this.status = status;
    this.error = error ?? null;
    this.emit('status', status);
  }

  sendAction(action) { return this.request('action', action); }
  sendChat({ text, to = null }) { return this.request('chat', { text, to }); }
  sendClip(clip, { to = null } = {}) {
    const { clipId, mime, data, ms } = clip;
    return this.request('clip', { clipId, mime, data, ms, to });
  }
  setProfile({ name, profile } = {}) { return this.request('profile', { name, profile }); }
  setVoiceState(state) { return this.request('voice', { state }); }
  setCameraState(on) { return this.request('camera', { on }); }

  /** 大家改成同桌玩時先全部關掉，免得多支手機互相回音。之後仍可手動開。 */
  applySettings(settings) {
    const gathered = settings.together && !this.settings.together;
    this.settings = settings;
    if (gathered) { this.voice.leave(); this.video.stop(); }
    this.emit('settings', settings);
  }

  addMessage(msg) {
    if (this.messages.some((m) => m.id === msg.id)) return;
    this.messages.push(msg);
    if (this.messages.length > KEEP_CHAT) this.messages.shift();
    this.emit('chat', msg);
  }

  addClip(clip, silent = false) {
    if (this.clips.has(clip.clipId)) return;
    this.clips.set(clip.clipId, clip);
    if (this.clips.size > KEEP_CLIPS) this.clips.delete(this.clips.keys().next().value);
    if (!silent) this.emit('clip', clip);
  }

  // 一局裡螢幕暗掉，在同桌玩時很顯眼，也會讓手機中斷連線。
  async #keepAwake() {
    if (this.status === 'closed' || document.visibilityState !== 'visible') return;
    try {
      const lock = await navigator.wakeLock?.request('screen');
      if (this.status === 'closed') lock?.release();
      else this.#wakeLock = lock;
    } catch { /* 不支援或省電模式，照常玩 */ }
  }

  close(reason) {
    if (this.status === 'closed') return;
    const entered = this.status !== 'connecting';
    this.voice.leave();
    this.video.leave();
    this.setStatus('closed', reason);
    clearInterval(this.#ticker);
    document.removeEventListener('visibilitychange', this.onVisible);
    removeEventListener('pagehide', this.onHide);
    this.#wakeLock?.release().catch(() => {});
    // 還原時若只是網路不通，保留存檔讓玩家再試一次。
    if (entered || FINAL.includes(reason)) writeStore('sessionStorage', SESSION_KEY, null);
    // 自己按離開不算出錯，不帶原因。
    this.emit('closed', reason === 'left' ? null : reason);
    // 讓最後一則訊息有時間送出去。
    setTimeout(() => this.signal?.close(), 300);
  }
}

export class HostRoom extends Room {
  isHost = true;
  appState = null;
  #seats = new Map();   // id → { id, name, profile, token, isBot, link, voice, offlineAt, seen, ... }
  #links = new Set();
  #removed = new Set();
  #history = [];        // 完整聊天內容，用來補發；room.messages 只有房主本人看得到的
  #actionHandler = null;
  #viewProvider = null;
  #lastOwnView = null;
  #saveTimer;

  static async create({ name, profile, peerOptions, saved } = {}) {
    const room = new HostRoom();
    try {
      await room.#open({ name, profile, peerOptions, saved });
    } catch (err) {
      room.close(err.code);
      throw err;
    }
    return room;
  }

  async #open({ name, profile, peerOptions, saved }) {
    if (saved) {
      Object.assign(this, {
        code: saved.code, id: saved.id, settings: saved.settings, locked: saved.locked,
        comms: normalizeComms(saved.comms), appState: saved.appState,
      });
      for (const s of saved.seats) {
        this.#seats.set(s.id, { ...s, link: null, voice: null, seen: new Map(), offlineAt: s.isBot ? null : Date.now() });
      }
      this.#removed = new Set(saved.removed);
      this.#history = saved.messages;
      this.messages = this.#history.map((m) => this.#trim(m, this.id));
      this.#seats.get(this.id).offlineAt = null;
    } else {
      this.id = randomString(8);
      this.#seat({ id: this.id, name, profile, token: randomString(24) });
    }
    // 剛重新整理時，配對服務可能還以為舊分頁在線，等它放掉房號。
    const deadline = Date.now() + (saved ? 45000 : 0);
    for (let tries = 0; ; tries++) {
      if (!saved) this.code = newCode();
      const id = hostPeerId(this.code);
      this.signal = new Signal(() => id, peerOptions);
      try { await this.signal.open(); break; } catch (err) {
        const again = err.code === 'code-taken' && (saved ? Date.now() < deadline : tries < 9);
        if (!again) throw err;
        if (saved) await sleep(1500);
      }
    }
    this.signal.on('connection', (conn) => this.#accept(conn));
    this.signal.on('open', () => this.#sync());
    this.voice.attach();
    this.video.attach();
    this.setStatus('connected');
    this.#sync();
  }

  // ---- 名單 ----

  #seat({ id = randomString(8), name, profile, token = null, isBot = false }) {
    const taken = new Set([...this.#seats.values()].map((s) => s.name));
    const base = cleanName(name);
    let unique = base;
    for (let n = 2; taken.has(unique); n++) unique = `${base}${n}`;
    const seat = {
      id, name: unique, profile: smallObject(profile, 500) ?? {}, token, isBot,
      link: null, voice: null, offlineAt: null, seen: new Map(),
    };
    this.#seats.set(id, seat);
    return seat;
  }

  #online(seat) { return seat.isBot || seat.id === this.id || !!seat.link; }

  #sync() {
    this.players = [...this.#seats.values()].map((s) => ({
      id: s.id, name: s.name, profile: s.profile, isBot: s.isBot, isHost: s.id === this.id,
      online: this.#online(s), voice: this.#online(s) ? s.voice : null, camera: this.#online(s) && !!s.camera,
      peerId: s.isBot ? null : s.id === this.id ? hostPeerId(this.code) : s.link?.conn.peer ?? null,
    }));
    this.#broadcast({ t: 'players', players: this.players, locked: this.locked });
    this.emit('players', this.players);
    this.#save();
  }

  #broadcast(msg, except) {
    for (const s of this.#seats.values()) if (s.link && s.id !== except) s.link.send(msg);
  }

  // ---- 連線 ----

  #accept(conn) {
    let seat = null;
    const link = new Link(conn, (msg) => {
      if (msg.t === 'ping') link.send({ t: 'pong', at: msg.at, now: Date.now() });
      else if (msg.t === 'hello' && !seat) seat = this.#hello(link, msg);
      else if (seat?.link === link) this.#message(seat, msg);
    }, () => {
      this.#links.delete(link);
      if (seat?.link !== link) return;
      seat.link = null;
      seat.voice = null;
      seat.camera = false;
      seat.offlineAt = Date.now();
      if (this.#seats.has(seat.id)) this.#sync();
    });
    this.#links.add(link);
  }

  #refuse(link, error) {
    link.send({ t: 'refuse', error });
    setTimeout(() => link.down(), 500);
    return null;
  }

  #hello(link, msg) {
    if (msg.v !== PROTOCOL) return this.#refuse(link, 'version');
    const token = typeof msg.token === 'string' && msg.token.length >= 16 && msg.token.length <= 64 ? msg.token : null;
    if (!token) return this.#refuse(link, 'version');
    if (this.#removed.has(token) || this.#removed.has(msg.seat)) return this.#refuse(link, 'removed');

    let seat = [...this.#seats.values()].find((s) => s.token === token && s.id !== this.id);
    if (!seat && msg.seat) {
      // 同一台裝置之前的位子。那個分頁還活著，就代表這是另一位玩家借同一台裝置加入。
      seat = [...this.#seats.values()].find((s) => s.token === msg.seat && s.id !== this.id);
      if (seat?.link && Date.now() - seat.link.lastSeen < HEARTBEAT + 1500) seat = null;
      if (seat) seat.token = token;
    }
    if (!seat) {
      if (this.locked) return this.#refuse(link, 'in-progress');
      if (this.#seats.size >= MAX_PLAYERS) return this.#refuse(link, 'full');
      seat = this.#seat({ name: msg.name, profile: msg.profile, token });
    }
    const old = seat.link;
    seat.link = link;
    seat.offlineAt = null;
    seat.voice = null;
    seat.camera = false;
    if (old) {
      // 同一個分頁重連時不必通知；另一個分頁搶走位子時，舊分頁要停止重連。
      if (old.tab !== msg.tab) old.send({ t: 'bye', reason: 'replaced' });
      setTimeout(() => old.down(), 500);
    }
    link.tab = msg.tab;
    link.lastView = null;
    link.send({
      t: 'welcome', id: seat.id, now: Date.now(), settings: this.settings, comms: this.comms,
      messages: this.#history.filter((m) => this.#visible(m, seat.id)).map((m) => this.#trim(m, seat.id)),
    });
    this.#sync();
    for (const clip of this.clips.values()) if (clip.audience.includes(seat.id)) link.send({ t: 'clip', clip: this.#bare(clip) });
    this.#pushTo(seat);
    return seat;
  }

  async #message(seat, msg) {
    if (msg.t === 'gone') return seat.link.down();
    if (msg.t === 'leave') return this.#depart(seat);
    if (msg.t !== 'req' || typeof msg.seq !== 'string') return;
    // 重連後對方會重送沒收到回覆的請求，同一個序號只能執行一次。
    if (!seat.seen.has(msg.seq)) {
      seat.seen.set(msg.seq, this.#handle(seat, msg.kind, msg.body));
      if (seat.seen.size > 60) seat.seen.delete(seat.seen.keys().next().value);
    }
    const result = await seat.seen.get(msg.seq);
    seat.link?.send({ t: 'res', seq: msg.seq, result });
  }

  request(kind, body) {
    if (this.status === 'closed') return Promise.resolve({ ok: false, error: 'closed' });
    // 和來賓一樣走一次 JSON，避免介面拿到引擎內部的物件。
    return this.#handle(this.#seats.get(this.id), kind, JSON.parse(JSON.stringify(body ?? null)));
  }

  async #handle(seat, kind, body) {
    if (!body || typeof body !== 'object') return { ok: false, error: 'empty' };
    if (kind === 'action') return this.#act(seat.id, body);
    if (kind === 'chat') return this.#chat(seat, body);
    if (kind === 'clip') return this.#clip(seat, body);
    if (kind === 'voice') {
      seat.voice = ['mic', 'muted', 'listen'].includes(body.state) ? body.state : null;
      this.#sync();
      return { ok: true };
    }
    if (kind === 'camera') {
      const others = [...this.#seats.values()].filter((s) => s !== seat && s.camera).length;
      if (body.on && others >= MAX_CAMERAS) return { ok: false, error: 'camera-full' };
      seat.camera = !!body.on;
      this.#sync();
      return { ok: true };
    }
    if (kind === 'profile') {
      if (body.name != null && !this.locked) {
        const base = cleanName(body.name);
        let unique = base;
        for (let n = 2; [...this.#seats.values()].some((s) => s !== seat && s.name === unique); n++) unique = `${base}${n}`;
        seat.name = unique;
      }
      if (body.profile) seat.profile = smallObject({ ...seat.profile, ...body.profile }, 500) ?? seat.profile;
      this.#sync();
      return { ok: true };
    }
    return { ok: false, error: 'bad-target' };
  }

  async #act(id, action) {
    if (!this.#actionHandler) return { ok: false, error: 'closed' };
    try {
      const r = await this.#actionHandler(id, action);
      if (r && typeof r === 'object') return { ...r, ok: r.ok !== false };
      return { ok: r !== false };
    } catch (err) {
      console.error('[net] 處理玩家動作時出錯', err);
      return { ok: false, error: 'host-error' };
    }
  }

  // ---- 聊天 ----

  /** 檢查發言資格，回傳錯誤代碼或 null。 */
  #blocked(seat, to) {
    if (this.comms.silenced.includes(seat.id)) return 'silenced';
    if (to != null) {
      const target = this.#seats.get(to);
      if (!target || to === seat.id || !sameGroup(this.comms, seat.id, to)) return 'bad-target';
      if (!this.comms.whisper) return 'whisper-off';
    } else if (!this.comms.chat) return 'chat-off';
    const now = Date.now();
    seat.recent = (seat.recent ?? []).filter((t) => now - t < 5000);
    if (seat.recent.length >= 6) return 'too-fast';
    seat.recent.push(now);
    return null;
  }

  #audience(from, to) {
    if (to != null) return [from, to];
    return [...this.#seats.keys()].filter((id) => sameGroup(this.comms, from, id));
  }

  // audience 為 null 代表公開，之後加入的人也看得到。
  #visible(msg, id) { return !msg.audience || msg.to != null || msg.audience.includes(id); }
  #trim({ audience, ...msg }, id) {
    if (msg.to == null || audience.includes(id)) return msg;
    const { text, ...rest } = msg;
    return { ...rest, hidden: true };
  }

  #post(msg) {
    this.#history.push(msg);
    if (this.#history.length > KEEP_CHAT) this.#history.shift();
    for (const s of this.#seats.values()) {
      if (!this.#visible(msg, s.id)) continue;
      const mine = this.#trim(msg, s.id);
      if (s.id === this.id) this.addMessage(mine);
      else s.link?.send({ t: 'chat', msg: mine });
    }
    this.#save();
  }

  #chat(seat, { text, to = null }) {
    const clean = cleanText(text);
    if (!clean) return { ok: false, error: 'empty' };
    if ([...clean].length > 200) return { ok: false, error: 'too-long' };
    const error = this.#blocked(seat, to);
    if (error) return { ok: false, error };
    this.#post({
      id: randomString(10), at: Date.now(), from: seat.id, kind: to == null ? 'say' : 'whisper', text: clean, to,
      audience: to == null && !this.comms.groups ? null : this.#audience(seat.id, to),
    });
    return { ok: true };
  }

  async #clip(seat, { clipId, mime, data, ms, to = null }) {
    if (typeof clipId !== 'string' || !/^[a-z0-9]{8,32}$/.test(clipId) || this.clips.has(clipId)
      || typeof mime !== 'string' || !/^audio\/[\w.+-]+(;[ \w.="+-]*)?$/.test(mime)
      || typeof data !== 'string' || !data || !(ms > 0)) return { ok: false, error: 'empty' };
    if (data.length > MAX_CLIP || ms > MAX_CLIP_MS) return { ok: false, error: 'too-long' };
    const error = this.#blocked(seat, to);
    if (error) return { ok: false, error };
    const audience = this.#audience(seat.id, to);
    // 遊戲中由引擎決定能不能傳，並記進 view.log；大廳則直接成為一則聊天。
    if (this.locked && this.#actionHandler) {
      const r = await this.#act(seat.id, { type: 'clip', clipId, ms, ...(to != null && { to }) });
      if (!r.ok) return r;
    }
    const clip = { clipId, from: seat.id, to, mime, data, ms: Math.round(ms), at: Date.now(), audience };
    this.addClip(clip, !audience.includes(this.id));
    for (const id of audience) this.#seats.get(id)?.link?.send({ t: 'clip', clip: this.#bare(clip) });
    if (!this.locked) {
      this.#post({ id: clipId, at: clip.at, from: seat.id, kind: 'clip', clipId, ms: clip.ms, to, audience: this.comms.groups || to != null ? audience : null });
    }
    return { ok: true };
  }

  #bare({ audience, ...clip }) { return clip; }

  // ---- 給整合端用的房主功能 ----

  onAction(fn) { this.#actionHandler = fn; }
  setViewProvider(fn) { this.#viewProvider = fn; this.pushViews(); }

  /** 每人只送自己的畫面，內容沒變就不送，可以放心每 250 毫秒呼叫一次。 */
  pushViews() {
    for (const s of this.#seats.values()) if (s.link || s.id === this.id) this.#pushTo(s);
  }

  #pushTo(seat) {
    if (!this.#viewProvider) return;
    let view;
    try { view = this.#viewProvider(seat.id) ?? null; } catch (err) { console.error('[net] 產生玩家畫面時出錯', err); return; }
    // now 每次都不同，不算內容變化；各裝置改用 room.now() 倒數。
    const key = JSON.stringify(view && { ...view, now: 0 });
    if (seat.id === this.id) {
      if (key === this.#lastOwnView) return;
      this.#lastOwnView = key;
      this.view = JSON.parse(JSON.stringify(view));
      this.emit('view', this.view);
    } else if (seat.link && key !== seat.link.lastView && seat.link.send({ t: 'view', view })) {
      seat.link.lastView = key;
    }
  }

  setSettings(patch) {
    this.applySettings(JSON.parse(JSON.stringify({ ...this.settings, ...patch })));
    this.#broadcast({ t: 'settings', settings: this.settings });
    this.#save();
  }

  setComms(patch) {
    const next = normalizeComms(patch, OPEN_COMMS);
    if (JSON.stringify(next) === JSON.stringify(this.comms)) return;
    this.comms = next;
    this.#broadcast({ t: 'comms', comms: next });
    this.emit('comms', next);
    this.#save();
  }

  setLocked(locked) {
    this.locked = !!locked;
    this.#sync();
  }

  addBot({ name, profile } = {}) {
    if (this.#seats.size >= MAX_PLAYERS) return null;
    const used = new Set([...this.#seats.values()].map((s) => s.name));
    const seat = this.#seat({ isBot: true, name: name ?? BOT_NAMES.find((n) => !used.has(n)), profile });
    this.#sync();
    return this.players.find((p) => p.id === seat.id);
  }

  removePlayer(id) {
    const seat = this.#seats.get(id);
    if (!seat || id === this.id) return;
    if (seat.token) this.#removed.add(seat.token);
    seat.link?.send({ t: 'bye', reason: 'removed' });
    this.#drop(seat);
  }

  /** 主動離開：大廳裡讓出位子；遊戲中保留位子，這局才能繼續。 */
  #depart(seat) {
    if (this.locked) seat.link?.down();
    else this.#drop(seat);
  }

  #drop(seat) {
    this.#seats.delete(seat.id);
    const link = seat.link;
    seat.link = null;
    setTimeout(() => link?.down(), 500);
    this.#sync();
  }

  postChat({ from, text }) {
    this.#post({
      id: randomString(10), at: Date.now(), from, kind: from ? 'say' : 'system', text: cleanText(text), to: null,
      audience: from && this.comms.groups ? this.#audience(from, null) : null,
    });
  }

  /** 引擎的存檔。房主重新整理後，從 restoreRoom() 得到的 room.appState 取回。 */
  saveState(state) {
    this.appState = state;
    this.#save();
  }

  #save() {
    if (this.#saveTimer || this.status !== 'connected') return;
    this.#saveTimer = setTimeout(() => { this.#saveTimer = null; this.#saveNow(); }, 200);
  }

  #saveNow() {
    if (this.status !== 'connected') return;
    writeStore('sessionStorage', SESSION_KEY, {
      role: 'host', at: Date.now(), code: this.code, id: this.id, settings: this.settings, comms: this.comms,
      locked: this.locked, appState: this.appState, removed: [...this.#removed],
      messages: this.#history.filter((m) => m.kind !== 'clip'),
      seats: [...this.#seats.values()].map(({ id, name, profile, token, isBot }) => ({ id, name, profile, token, isBot })),
    });
  }

  now() { return Date.now(); }

  tick(now, slept) {
    let changed = false;
    for (const link of this.#links) {
      if (slept) link.lastSeen = now;
      else if (now - link.lastSeen > DEAD_AFTER) link.down();
    }
    for (const s of this.#seats.values()) {
      if (!this.locked && s.offlineAt && !slept && now - s.offlineAt > LOBBY_GRACE) {
        this.#seats.delete(s.id);
        changed = true;
      }
    }
    if (changed) this.#sync();
  }

  wake() { this.signal?.wake(); }
  retry() { this.wake(); }

  goodbye() {
    this.#saveNow();
    this.#broadcast({ t: 'gone' });
  }

  leave() {
    this.#broadcast({ t: 'bye', reason: 'host-left' });
    this.close('left');
  }
}

export class GuestRoom extends Room {
  isHost = false;
  #link = null; #token; #seat; #name; #profile; #offset = 0; #bestRtt = Infinity; #lastPing = 0;
  #pending = new Map(); #seq = 0; #session = randomString(6); #tab = randomString(8);
  #running = false; #skipWait = null;

  static async join({ code, name, profile, peerOptions, token, tab, seat } = {}) {
    const clean = normalizeCode(code);
    if (!clean) throw new NetError('room-not-found');
    const room = new GuestRoom();
    room.code = clean;
    room.#token = token ?? randomString(24);
    room.#seat = seat;
    if (tab) room.#tab = tab;
    room.#name = cleanName(name);
    room.#profile = profile;
    room.signal = new Signal(() => `ev-${randomString(20)}`, peerOptions);
    try {
      await room.signal.open();
      // 建立連線的訊息偶爾會遺失，等不到就自動重來一次，不必讓玩家自己再按。
      try { await room.#connect(8000); } catch (err) {
        if (err.code !== 'connect-failed') throw err;
        await room.#connect(15000);
      }
    } catch (err) {
      room.close(err.code);
      throw err;
    }
    room.voice.attach();
    room.video.attach();
    return room;
  }

  #connect(timeout) {
    return new Promise((resolve, reject) => {
      const conn = this.signal.peer.connect(hostPeerId(this.code), { reliable: true });
      if (!conn) return reject(new NetError('signal-failed'));
      let settled = false;
      const link = new Link(conn, (msg) => {
        if (msg.t === 'refuse') return finish(new NetError(msg.error));
        if (msg.t === 'welcome' && !settled) { this.#welcome(link, msg); return finish(); }
        if (this.#link === link) this.#message(msg);
      }, () => {
        finish(new NetError('connect-failed'));
        if (this.#link === link) this.#dropped();
      });
      const off = this.signal.on('peer-unavailable', () => finish(new NetError('room-not-found')));
      const timer = setTimeout(() => finish(new NetError('connect-failed')), timeout);
      const finish = (err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        off();
        if (err) { reject(err); link.down(); } else resolve();
      };
      conn.on('open', () => link.send({
        t: 'hello', v: PROTOCOL, name: this.#name, profile: this.#profile, token: this.#token, seat: this.#seat, tab: this.#tab,
      }));
    });
  }

  #welcome(link, msg) {
    this.#link = link;
    this.id = msg.id;
    this.applySettings(msg.settings);
    this.comms = msg.comms;
    this.#offset = msg.now - Date.now();
    this.#bestRtt = Infinity;
    this.#lastPing = 0;
    const record = { role: 'guest', at: Date.now(), code: this.code, name: this.#name, profile: this.#profile, token: this.#token, tab: this.#tab };
    writeStore('sessionStorage', SESSION_KEY, record);
    writeStore('localStorage', seatKey(this.code), { at: record.at, token: this.#token });
    this.setStatus('connected');
    this.emit('comms', this.comms);
    for (const m of msg.messages) this.addMessage(m);
    for (const p of this.#pending.values()) link.send(p.msg);
    this.voice.announce();
    this.video.announce();
  }

  #message(msg) {
    if (msg.t === 'pong') {
      const now = Date.now();
      const rtt = now - msg.at;
      // 來回時間最短的那次最準。
      if (rtt <= this.#bestRtt) { this.#bestRtt = rtt; this.#offset = msg.now + rtt / 2 - now; }
    } else if (msg.t === 'players') {
      this.players = msg.players;
      this.locked = msg.locked;
      this.emit('players', this.players);
    } else if (msg.t === 'view') {
      this.view = msg.view;
      this.emit('view', this.view);
    } else if (msg.t === 'chat') this.addMessage(msg.msg);
    else if (msg.t === 'clip') this.addClip(msg.clip);
    else if (msg.t === 'comms') { this.comms = msg.comms; this.emit('comms', this.comms); }
    else if (msg.t === 'settings') this.applySettings(msg.settings);
    else if (msg.t === 'res') {
      this.#pending.get(msg.seq)?.resolve(msg.result);
      this.#pending.delete(msg.seq);
    } else if (msg.t === 'gone') this.#link.down();
    else if (msg.t === 'bye') this.close(msg.reason);
  }

  request(kind, body) {
    if (this.status === 'closed') return Promise.resolve({ ok: false, error: 'closed' });
    // 斷線時先留著，重連後會自動補送。
    return new Promise((resolve) => {
      const seq = `${this.#session}-${++this.#seq}`;
      const msg = { t: 'req', seq, kind, body };
      this.#pending.set(seq, { msg, resolve });
      this.#link?.send(msg);
    });
  }

  #dropped() {
    this.#link = null;
    // 語音和鏡頭狀態由 announce() 重送，舊的不必補。
    for (const [seq, p] of this.#pending) if (['voice', 'camera'].includes(p.msg.kind)) { p.resolve({ ok: false, error: 'connect-failed' }); this.#pending.delete(seq); }
    if (this.status === 'closed') return;
    this.setStatus('reconnecting');
    this.#reconnect();
  }

  async #reconnect() {
    if (this.#running) return;
    this.#running = true;
    const start = Date.now();
    for (let tries = 0; this.status !== 'closed' && !this.#link; tries++) {
      if (Date.now() - start > GIVE_UP_AFTER) { this.setStatus('lost', 'connect-failed'); break; }
      if (tries) await pause(Math.min(500 * 2 ** tries, 5000), (skip) => { this.#skipWait = skip; });
      if (this.status === 'closed') break;
      try {
        await this.signal.waitOpen(8000);
        if (this.status === 'closed') break;
        await this.#connect(9000);
      } catch (err) {
        // 找不到房主可能只是對方正在重新整理，繼續試；被明確拒絕才停。
        if (FINAL.includes(err.code)) this.close(err.code);
      }
    }
    this.#running = false;
  }

  now() { return Math.round(Date.now() + this.#offset); }

  tick(now, slept) {
    const link = this.#link;
    if (!link) return;
    if (slept) link.lastSeen = now;
    else if (now - link.lastSeen > DEAD_AFTER) return link.down();
    if (now - this.#lastPing >= HEARTBEAT || slept) {
      this.#lastPing = now;
      link.send({ t: 'ping', at: now });
    }
  }

  wake() {
    this.signal?.wake();
    this.#skipWait?.();
    this.tick(Date.now(), true);
  }

  /** status 是 lost 之後，讓玩家按一下再試。 */
  retry() {
    if (this.status !== 'lost') return this.wake();
    this.setStatus('reconnecting');
    this.signal.wake();
    this.#reconnect();
  }

  goodbye() { this.#link?.send({ t: 'gone' }); }

  close(reason) {
    if (this.status === 'closed') return;
    super.close(reason);
    this.#skipWait?.();
    for (const p of this.#pending.values()) p.resolve({ ok: false, error: 'closed' });
    this.#pending.clear();
    if (['left', 'removed', 'host-left'].includes(reason)) writeStore('localStorage', seatKey(this.code), null);
    const link = this.#link;
    this.#link = null;
    setTimeout(() => link?.down(), 300);
  }

  leave() {
    this.#link?.send({ t: 'leave' });
    this.close('left');
  }
}

export function savedSession() {
  const s = readStore('sessionStorage', SESSION_KEY);
  return s && Date.now() - s.at < SESSION_TTL ? s : null;
}

/** 手機把分頁關掉後，從邀請連結再進來也能坐回原位。 */
export function savedSeat(code) {
  const s = readStore('localStorage', seatKey(code));
  return s && Date.now() - s.at < SESSION_TTL ? s.token : null;
}
