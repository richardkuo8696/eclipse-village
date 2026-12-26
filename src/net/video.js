// 視訊：開鏡頭的人各自把畫面送給每位玩家，和語音分開走，鏡頭壞掉不影響通話。
import { Emitter } from './util.js';
import { canSee } from './comms.js';

export const MAX_CAMERAS = 8;
// 每一位觀眾都要另外壓縮一次畫面，這是手機發熱的主因，所以手機的總量減半、張數也較低。
const LIGHT = globalThis.matchMedia?.('(pointer: coarse)').matches ?? false;
const UPLOAD_KBPS = LIGHT ? 500 : 1000;   // 所有對象加起來的上傳上限
const FPS = LIGHT ? 12 : 15;
const RETRY_MAX = 15000;

export class Video extends Emitter {
  self = null;
  streams = {};
  #room; #facing = 'user'; #out = new Map(); #in = new Map(); #retries = new Map();
  #waiting = new Set(); #timer; #epoch = 0; #attached = false;

  constructor(room) {
    super();
    this.#room = room;
    // 切到別的 App 時停送畫面，回來自動恢復。
    this.onVisible = () => this.#pause();
  }

  get active() { return !!this.self; }

  attach() {
    this.#attached = true;
    const { signal } = this.#room;
    signal.on('call', (call) => { if (call.metadata?.kind === 'video') this.#incoming(call); });
    signal.on('open', () => this.#reconcile());
    this.#room.on('players', () => this.#reconcile());
    this.#room.on('comms', () => this.#reconcile());
  }

  /** 開鏡頭，要在點擊事件裡呼叫。 */
  async start() {
    if (!this.#attached) return { ok: false, error: 'closed' };
    if (this.self) return { ok: true };
    const epoch = ++this.#epoch;
    const others = this.#room.players.filter((p) => p.camera && p.id !== this.#room.id).length;
    if (others >= MAX_CAMERAS) return { ok: false, error: 'camera-full' };
    let stream;
    try { stream = await this.#open(); } catch (err) { return { ok: false, error: cameraError(err) }; }
    if (epoch !== this.#epoch) { stop(stream); return { ok: false, error: 'left' }; }
    // 房主再確認一次名額，兩個人同時按也不會超過。
    const r = await this.#room.setCameraState(true);
    if (!r.ok || epoch !== this.#epoch) { stop(stream); return { ok: false, error: r.error ?? 'left' }; }
    this.#use(stream);
    this.#timer = setInterval(() => this.#reconcile(), 2000);
    document.addEventListener('visibilitychange', this.onVisible);
    this.#reconcile();
    return { ok: true };
  }

  stop() {
    this.#epoch++;
    clearInterval(this.#timer);
    document.removeEventListener('visibilitychange', this.onVisible);
    for (const id of [...this.#out.keys()]) this.#drop(this.#out, id);
    this.#retries.clear();
    if (!this.self) return;
    stop(this.self);
    this.self = null;
    if (this.#room.status !== 'closed') this.#room.setCameraState(false);
    this.emit('state', { active: false });
  }

  /** 離開房間：連別人的畫面也一起收掉。 */
  leave() {
    this.stop();
    for (const id of [...this.#in.keys()]) this.#drop(this.#in, id);
  }

  /** 手機切換前後鏡頭。 */
  async flip() {
    if (!this.self) return { ok: false, error: 'closed' };
    const epoch = this.#epoch;
    this.#facing = this.#facing === 'user' ? 'environment' : 'user';
    // 多數手機不能同時開兩支鏡頭，先關再開。
    stop(this.self);
    let stream;
    try { stream = await this.#open(); } catch (err) { this.stop(); return { ok: false, error: cameraError(err) }; }
    if (epoch !== this.#epoch) { stop(stream); return { ok: false, error: 'left' }; }
    this.#use(stream);
    const track = stream.getVideoTracks()[0];
    for (const c of this.#out.values()) c.call.peerConnection?.getSenders()[0]?.replaceTrack(track).catch(() => {});
    return { ok: true };
  }

  /** 重新連上房主後，把鏡頭狀態再報一次。 */
  async announce() {
    if (!this.self) return;
    const r = await this.#room.setCameraState(true);
    if (r.error === 'camera-full') this.stop();
  }

  #open() {
    return navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 320 }, height: { ideal: 240 }, frameRate: { ideal: FPS, max: 20 }, facingMode: this.#facing },
    });
  }

  #pause() {
    this.self?.getVideoTracks().forEach((t) => { t.enabled = document.visibilityState === 'visible'; });
  }

  #use(stream) {
    this.self = stream;
    const track = stream.getVideoTracks()[0];
    track.contentHint = 'motion';
    track.addEventListener('ended', () => { if (this.self === stream) this.stop(); });
    this.#pause();
    this.emit('state', { active: true });
  }

  #reconcile() {
    const { players, id: me, comms, signal } = this.#room;
    const people = new Map(players.filter((p) => !p.isBot && p.id !== me).map((p) => [p.id, p]));
    for (const [id, c] of this.#in) {
      const p = people.get(id);
      if (!p || !canSee(comms, id, me) || (p.online && (!p.camera || p.peerId !== c.peerId))) this.#drop(this.#in, id);
    }
    for (const call of [...this.#waiting]) this.#incoming(call);
    const allowed = (p) => p && canSee(comms, me, p.id);
    for (const [id, c] of this.#out) {
      const p = people.get(id);
      if (!allowed(p) || (p.online && p.peerId !== c.peerId)) this.#drop(this.#out, id);
    }
    if (!this.self || !signal.online) return;
    for (const [id, p] of people) {
      if (!allowed(p) || !p.online || !p.peerId || this.#out.has(id)) continue;
      if ((this.#retries.get(id)?.at ?? 0) > Date.now()) continue;
      const call = signal.peer.call(p.peerId, this.self, { metadata: { kind: 'video' } });
      if (call) this.#track(this.#out, id, call);
    }
    this.#fit();
  }

  #incoming(call) {
    const { players, id: me, comms } = this.#room;
    const from = players.find((p) => p.peerId === call.peer && p.id !== me);
    if (!from?.camera || !canSee(comms, from.id, me)) {
      // 名單或分組通知可能晚一步到，稍等一下。
      if (!this.#waiting.has(call)) {
        this.#waiting.add(call);
        setTimeout(() => { if (this.#waiting.delete(call)) call.close(); }, 8000);
      }
      return;
    }
    this.#waiting.delete(call);
    this.#drop(this.#in, from.id);
    call.answer();
    this.#track(this.#in, from.id, call);
    call.on('stream', (stream) => {
      if (this.#in.get(from.id)?.call !== call) return;
      this.streams = { ...this.streams, [from.id]: stream };
      this.emit('streams', this.streams);
    });
  }

  #track(map, id, call) {
    const c = { call, peerId: call.peer };
    map.set(id, c);
    const fail = () => {
      if (map.get(id) !== c) return;
      this.#drop(map, id);
      if (map !== this.#out) return;
      const tries = (this.#retries.get(id)?.tries ?? 0) + 1;
      this.#retries.set(id, { tries, at: Date.now() + Math.min(1000 * 2 ** tries, RETRY_MAX) });
    };
    c.timer = setTimeout(fail, 15000);
    call.on('close', fail);
    call.on('error', fail);
    const pc = call.peerConnection;
    pc?.addEventListener('iceconnectionstatechange', () => {
      clearTimeout(c.timer);
      const s = pc.iceConnectionState;
      if (s === 'connected' || s === 'completed') { this.#retries.delete(id); this.#fit(); }
      else if (s === 'failed' || s === 'closed') fail();
      else c.timer = setTimeout(fail, s === 'disconnected' ? 6000 : 15000);
    });
  }

  #drop(map, id) {
    const c = map.get(id);
    if (!c) return;
    map.delete(id);
    clearTimeout(c.timer);
    c.call.close();
    if (map === this.#in && this.streams[id]) {
      const { [id]: _, ...rest } = this.streams;
      this.streams = rest;
      this.emit('streams', rest);
    }
  }

  /** 人越多，每一路的畫質越低，總上傳量維持不變。 */
  #fit() {
    const n = this.#out.size;
    if (!n) return;
    const kbps = Math.round(Math.min(300, UPLOAD_KBPS / n));
    const scale = kbps >= 200 ? 1 : kbps >= 120 ? 1.5 : 2;
    for (const c of this.#out.values()) {
      const sender = c.call.peerConnection?.getSenders()[0];
      const params = sender?.getParameters();
      if (!params?.encodings?.length || c.kbps === kbps) continue;
      Object.assign(params.encodings[0], { maxBitrate: kbps * 1000, maxFramerate: n > 5 ? 8 : FPS, scaleResolutionDownBy: scale });
      c.kbps = kbps;
      sender.setParameters(params).catch(() => { c.kbps = 0; });
    }
  }
}

const stop = (stream) => stream.getTracks().forEach((t) => t.stop());

function cameraError(err) {
  if (err?.name === 'NotAllowedError' || err?.name === 'SecurityError') return 'camera-denied';
  return err?.name === 'NotFoundError' || err?.name === 'OverconstrainedError' ? 'camera-missing' : 'camera-failed';
}
