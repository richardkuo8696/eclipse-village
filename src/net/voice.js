// 語音通話：玩家之間兩兩直連。每一對由 id 較小的一方撥號，避免互撥撞線。
//
// 噤聲、分組、靜音時直接停送，不只是改圖示。
// 兩個人都沒開麥克風就不必接通，省下手機的電和流量。
import { Emitter } from './util.js';
import { cleanTrack, prepareCleaner } from './clean.js';
import { Gate, farLevel, oneWindow } from './gate.js';
import { canHear, canSpeak, sameGroup } from './comms.js';

const RETRY_MAX = 15000;
const SETUP_TIMEOUT = 15000;
const DROP_AFTER = 6000;

// "all" 連旁白、音效和唸字的聲音都一起消除；不認得這個值的瀏覽器會當成 true。
// AI 去雜音可用時，關掉瀏覽器自己的去雜音，兩層疊在一起會讓人聲變悶。
const micOptions = (ai) => ({ audio: { echoCancellation: 'all', noiseSuppression: !ai, autoGainControl: true, channelCount: 1 } });

export function micError(err) {
  if (err?.name === 'NotAllowedError' || err?.name === 'SecurityError') return 'mic-denied';
  if (err?.name === 'NotFoundError' || err?.name === 'OverconstrainedError') return 'mic-missing';
  return 'mic-failed';
}

// 每個分頁只登記一次；換房間時沿用。
let win;
let current;

export class Voice extends Emitter {
  joined = false;
  muted = false;
  deafened = false;
  levels = {};
  /** 這台裝置正在播旁白：0–1，麥克風收到的旁白不要再傳給大家。 */
  narration = 0;
  #room; #mic = null; #tap = null; #open = true; #win = null; #clean = null; #ctx = null; #silence = null; #analyser = null; #buffer = null;
  #calls = new Map();    // 玩家 id → { call, peerId, audio, sender, state, ... }
  #retries = new Map();  // 玩家 id → { tries, at }
  #volumes = new Map(); #waiting = new Set();
  #timers = []; #box = null; #attached = false; #talkUntil = {}; #blocked = false; #epoch = 0; #echo = new Gate();

  constructor(room) {
    super();
    this.#room = room;
    win ??= oneWindow('eclipse-village:window', () => current?.refresh());
    this.#win = win;
    current = this;
  }

  get hasMic() { return !!this.#mic; }
  /** 本人的麥克風聲音現在真的有送出去嗎？ */
  get live() { return this.joined && !!this.#mic && !this.muted && canSpeak(this.#room.comms, this.#room.id); }
  /** AI 去雜音現在有沒有在運作。 */
  get cleaning() { return !!this.#clean && this.#ctx?.state === 'running'; }
  /** 每位玩家的通話狀態：connecting / connected / failed。 */
  get peers() { return Object.fromEntries([...this.#calls].map(([id, c]) => [id, c.state])); }

  /** 房間連上之後才開始接電話。 */
  attach() {
    this.#attached = true;
    const { signal } = this.#room;
    signal.on('call', (call) => { if (call.metadata?.kind !== 'video') this.#incoming(call); });
    signal.on('open', () => this.#reconcile());
    this.#room.on('players', () => this.#reconcile());
    this.#room.on('comms', () => this.#gate());
  }

  /**
   * 加入通話，要在點擊事件裡呼叫。麥克風失敗時仍會加入收聽，
   * 回傳 { ok: true, mic: false, error: 'mic-denied' }。
   */
  async join({ mic = true } = {}) {
    if (!this.#attached) return { ok: false, error: 'closed' };
    this.#prepare();
    const epoch = this.#epoch;
    let error;
    if (mic && !this.#mic) {
      try {
        const ctx = this.#ctx;
        const ai = await prepareCleaner(ctx);
        const stream = await navigator.mediaDevices.getUserMedia(micOptions(ai));
        if (epoch !== this.#epoch) { stream.getTracks().forEach((t) => t.stop()); return { ok: false, error: 'left' }; }
        await this.#useMic(stream, ai);
      } catch (err) { error = micError(err); }
    }
    if (epoch !== this.#epoch) return { ok: false, error: 'left' };
    this.joined = true;
    if (!this.#timers.length) {
      this.#timers = [setInterval(() => this.#reconcile(), 2000), setInterval(() => this.#meter(), 200), setInterval(() => this.#guard(), 40)];
    }
    this.announce();
    this.#gate();
    this.#reconcile();
    this.emit('state', this.#summary());
    return { ok: true, mic: this.hasMic, ...(error && { error }) };
  }

  leave() {
    this.#epoch++;
    this.#timers.forEach(clearInterval);
    this.#timers = [];
    for (const id of [...this.#calls.keys()]) this.#hangUp(id);
    this.#retries.clear();
    this.#waiting.clear();
    this.#mic?.stop();
    this.#tap?.stop();
    this.#clean?.stop();
    this.#clean = this.#mic = this.#tap = this.#analyser = this.#silence = null;
    this.#ctx?.close().catch(() => {});
    this.#ctx = null;
    this.#box?.remove();
    this.#box = null;
    this.levels = {};
    if (!this.joined) return;
    this.joined = false;
    this.announce();
    this.emit('state', this.#summary());
  }

  setMuted(muted) {
    this.muted = !!muted;
    this.#gate();
    this.announce();
    this.emit('state', this.#summary());
  }

  /** 只關掉自己這邊的喇叭。 */
  setDeafened(deafened) {
    this.deafened = !!deafened;
    this.#gate();
    this.emit('state', this.#summary());
  }

  /** iPhone 不允許網頁調整音量，在那裡只有 0 會生效（靜音）。 */
  setVolume(id, volume) {
    this.#volumes.set(id, Math.min(1, Math.max(0, volume)));
    this.#gate();
  }

  /** 換到別的視窗玩、或換回來時，重新決定要不要收音和播放。 */
  refresh() { this.#gate(); }

  /** 收到 blocked 事件後，在下一次點擊時呼叫，讓瀏覽器放行聲音。 */
  resume() {
    this.#blocked = false;
    this.#ctx?.resume().catch(() => {});
    for (const c of this.#calls.values()) this.#play(c);
  }

  /** 把自己的語音狀態告訴房主；重連後由房間再呼叫一次。 */
  announce() {
    if (!this.#attached || this.#room.status === 'closed') return;
    const state = !this.joined ? null : !this.#mic ? 'listen' : this.muted ? 'muted' : 'mic';
    if (state || this.#room.me?.voice) this.#room.setVoiceState(state);
  }

  #summary() {
    return { joined: this.joined, mic: this.hasMic, cleaning: this.cleaning, muted: this.muted, deafened: this.deafened, live: this.live };
  }

  #prepare() {
    if (this.#ctx) { this.#ctx.resume().catch(() => {}); return; }
    try { this.#ctx = new AudioContext({ sampleRate: 48000, latencyHint: 'interactive' }); } catch { this.#ctx = new AudioContext(); }
    // 來電或切到背景時處理會暫停，這時改送原始聲音，通話才不會中斷。
    this.#ctx.onstatechange = () => this.#gate();
    this.#ctx.resume().catch(() => {});
    this.#silence = this.#ctx.createMediaStreamDestination().stream.getAudioTracks()[0];
    this.#box = document.createElement('div');
    this.#box.hidden = true;
    document.body.append(this.#box);
  }

  async #useMic(stream, ai) {
    const track = stream.getAudioTracks()[0];
    this.#mic = track;
    // 防回音會暫停送出，所以另外接一支只給自己量音量和去雜音用。
    const tap = this.#tap = track.clone();
    this.#echo = new Gate();
    this.#open = true;
    this.#analyser = this.#ctx.createAnalyser();
    this.#analyser.fftSize = 512;
    this.#buffer = new Float32Array(this.#analyser.fftSize);
    const source = this.#ctx.createMediaStreamSource(new MediaStream([tap]));
    if (ai) {
      try {
        const clean = await cleanTrack(this.#ctx, source);
        if (this.#mic !== track) { tap.stop(); return clean.stop(); }
        this.#clean = clean;
        clean.node.connect(this.#analyser);
      } catch (err) { console.warn('[net] AI 去雜音啟動失敗', err); }
    }
    if (!this.#clean) source.connect(this.#analyser);
    // 拔掉耳機或系統收回麥克風：換一支，換不到就改成收聽。
    track.addEventListener('ended', async () => {
      if (this.#mic !== track) return;
      tap.stop();
      this.#clean?.stop();
      this.#clean = this.#mic = this.#tap = this.#analyser = null;
      this.#gate();
      await this.join();
    });
  }

  // ---- 撥號與接聽 ----

  #reconcile() {
    if (!this.joined) return;
    const { players, id: me, signal } = this.#room;
    const talks = (p) => p?.voice === 'mic' || p?.voice === 'muted';
    const wanted = new Map(players.filter((p) => p.id !== me && !p.isBot && (!p.online || this.#mic || talks(p))).map((p) => [p.id, p]));
    for (const [id, c] of this.#calls) {
      const p = wanted.get(id);
      // 對方只是和房主斷線時，通話本身可能還好好的，先不掛斷。
      if (!p || (p.online && (!p.voice || p.peerId !== c.peerId))) this.#hangUp(id);
    }
    for (const call of [...this.#waiting]) this.#incoming(call);
    if (!signal.online) return;
    for (const [id, p] of wanted) {
      if (!p.voice || !p.peerId || this.#calls.has(id) || me > id) continue;
      if ((this.#retries.get(id)?.at ?? 0) > Date.now()) continue;
      const call = signal.peer.call(p.peerId, this.#outgoing(id));
      if (call) this.#track(id, call);
    }
  }

  #incoming(call) {
    const known = this.#room.players.find((p) => p.peerId === call.peer && p.id !== this.#room.id);
    if (!this.joined || !known) {
      // 對方可能比名單早到一步，稍等一下再決定。
      if (!this.#waiting.has(call)) {
        this.#waiting.add(call);
        setTimeout(() => { if (this.#waiting.delete(call)) call.close(); }, 8000);
      }
      return;
    }
    this.#waiting.delete(call);
    if (known.id > this.#room.id) return call.close();
    this.#hangUp(known.id);
    call.answer(this.#outgoing(known.id));
    this.#track(known.id, call);
  }

  #outgoing(id) {
    // 撥號時一定要有一條音軌，接通後不能說話的話再停送。
    return new MediaStream([this.#trackFor(id) ?? this.#silence]);
  }

  #trackFor(id) {
    return this.live && sameGroup(this.#room.comms, this.#room.id, id)
      ? (this.cleaning ? this.#clean.track : this.#mic) : null;
  }

  #track(id, call) {
    const c = { id, call, peerId: call.peer, state: 'connecting', audio: null };
    this.#calls.set(id, c);
    const pc = call.peerConnection;
    const fail = () => {
      if (this.#calls.get(id) !== c) return;
      this.#hangUp(id);
      const tries = (this.#retries.get(id)?.tries ?? 0) + 1;
      this.#retries.set(id, { tries, at: Date.now() + Math.min(1000 * 2 ** tries, RETRY_MAX) });
      this.emit('peers', { ...this.peers, ...(tries >= 3 && { [id]: 'failed' }) });
    };
    c.setup = setTimeout(fail, SETUP_TIMEOUT);
    call.on('stream', (stream) => {
      if (this.#calls.get(id) !== c || c.audio) return;
      const audio = document.createElement('audio');
      audio.autoplay = true;
      audio.setAttribute('playsinline', '');
      audio.srcObject = stream;
      this.#box.append(audio);
      c.audio = audio;
      this.#gate();
      this.#play(c);
    });
    call.on('close', fail);
    call.on('error', fail);
    const onIce = () => {
      const s = pc.iceConnectionState;
      clearTimeout(c.drop);
      if (s === 'connected' || s === 'completed') {
        clearTimeout(c.setup);
        this.#retries.delete(id);
        c.state = 'connected';
        this.#gate();
        this.emit('peers', this.peers);
      } else if (s === 'failed' || s === 'closed') fail();
      else if (s === 'disconnected') c.drop = setTimeout(fail, DROP_AFTER);
    };
    pc?.addEventListener('iceconnectionstatechange', onIce);
    this.emit('peers', this.peers);
  }

  #hangUp(id) {
    const c = this.#calls.get(id);
    if (!c) return;
    this.#calls.delete(id);
    clearTimeout(c.setup);
    clearTimeout(c.drop);
    if (c.audio) { c.audio.srcObject = null; c.audio.remove(); }
    c.call.close();
    this.#level(id, 0);
    this.emit('peers', this.peers);
  }

  #play(c) {
    c.audio?.play().catch((err) => {
      if (err.name !== 'NotAllowedError' || this.#blocked) return;
      this.#blocked = true;
      this.emit('blocked');
    });
  }

  /** 依目前規則，決定對每個人送什麼、播什麼。 */
  #gate() {
    const { comms, id: me } = this.#room;
    if (this.#tap) this.#tap.enabled = this.live;
    this.#clean?.run(this.live);
    this.#send();
    for (const [id, c] of this.#calls) {
      const sender = c.call.peerConnection?.getSenders()[0];
      const track = this.#trackFor(id);
      if (sender && c.state === 'connected' && sender.track !== track) sender.replaceTrack(track).catch(() => {});
      if (c.audio) {
        const volume = this.#volumes.get(id) ?? 1;
        c.audio.volume = volume;
        c.audio.muted = this.deafened || volume === 0 || !this.#win.active || !canHear(comms, id, me);
      }
    }
  }

  // ---- 防回音 ----

  #send() {
    const on = this.live && this.#open && this.#win.active;
    if (this.#mic && this.#mic.enabled !== on) this.#mic.enabled = on;
    if (this.#clean && this.#clean.track.enabled !== on) this.#clean.track.enabled = on;
  }

  /** 看著大家的音量，把喇叭漏回麥克風的聲音擋下來。 */
  #guard() {
    if (!this.#mic) return;
    let far = this.narration;
    for (const c of this.#calls.values()) if (c.audio && !c.audio.muted) far = Math.max(far, farLevel(c.call.peerConnection) * c.audio.volume);
    this.#open = !this.live || this.#ctx?.state !== 'running' || !this.#analyser || this.#echo.step(performance.now(), this.#loudness(), far);
    this.#send();
  }

  #loudness() {
    this.#analyser.getFloatTimeDomainData(this.#buffer);
    let sum = 0;
    for (const v of this.#buffer) sum += v * v;
    return Math.sqrt(sum / this.#buffer.length);
  }

  // ---- 誰在說話 ----

  #meter() {
    // 沒有真的送出去時不亮，免得喇叭的聲音讓自己看起來在說話。
    if (this.#analyser) this.#level(this.#room.id, this.live && this.#open ? this.#loudness() * 2 : 0);
    for (const [id, c] of this.#calls) {
      const receiver = c.call.peerConnection?.getReceivers()[0];
      const level = receiver?.getSynchronizationSources?.()[0]?.audioLevel ?? 0;
      this.#level(id, c.audio && !c.audio.muted ? level : 0);
    }
  }

  #level(id, raw) {
    const now = Date.now();
    const level = Math.min(1, raw);
    if (level > 0.02) this.#talkUntil[id] = now + 350;
    const talking = level > 0 && now < (this.#talkUntil[id] ?? 0);
    const before = this.levels[id] ?? 0;
    const next = talking ? Math.max(0.05, Math.round(level * 100) / 100) : 0;
    if (before === next) return;
    this.levels = { ...this.levels, [id]: next };
    this.emit('speaking', this.levels);
  }
}
