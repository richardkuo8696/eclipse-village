// 包住 PeerJS：連上配對服務，斷線後自動接回。
import { Peer } from 'peerjs';
import { Emitter, NetError } from './util.js';

/**
 * 事件：
 *   open(id)、offline、connection(conn)、call(call)、peer-unavailable
 * 配對服務斷線不影響已經連上的玩家，只是暫時不能有新的人加入。
 */
// PeerJS 內建的轉接主機已經沒有網域紀錄（2026-12-26 查過），留著只會拖慢連線，所以不用。
const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };

export class Signal extends Emitter {
  #makeId; #options; #timer; #tries = 0; #closed = false; #everOpen = false;
  peer = null;
  online = false;

  constructor(makeId, options) {
    super();
    this.#makeId = makeId;
    this.#options = options;
    this.wake = () => { if (!this.online) { this.#tries = 0; this.#retry(0); } };
    addEventListener('online', this.wake);
  }

  get id() { return this.online ? this.peer.id : null; }

  /** 第一次連線。失敗會丟出 NetError；成功之後的斷線一律自動處理。 */
  async open(timeout = 12000) {
    this.#create();
    try {
      await this.waitOpen(timeout, true);
    } catch (err) {
      this.close();
      throw err;
    }
    return this;
  }

  waitOpen(timeout, failFast = false) {
    if (this.online) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const offs = [];
      const done = (fn, arg) => { clearTimeout(timer); offs.forEach((off) => off()); fn(arg); };
      const timer = setTimeout(() => done(reject, new NetError('signal-failed')), timeout);
      offs.push(this.on('open', () => done(resolve)));
      if (failFast) offs.push(this.on('fatal', (code) => done(reject, new NetError(code))));
    });
  }

  #create() {
    const peer = new Peer(this.#makeId(), { debug: 0, config: ICE, ...this.#options });
    this.peer = peer;
    const mine = (fn) => (arg) => { if (this.peer === peer && !this.#closed) fn(arg); };
    peer.on('open', mine((id) => {
      this.online = this.#everOpen = true;
      this.#tries = 0;
      this.emit('open', id);
    }));
    peer.on('connection', mine((conn) => this.emit('connection', conn)));
    peer.on('call', mine((call) => this.emit('call', call)));
    peer.on('error', mine((err) => {
      if (err.type === 'peer-unavailable') this.emit('peer-unavailable', err);
      else if (!this.#everOpen) this.emit('fatal', err.type === 'unavailable-id' ? 'code-taken' : 'signal-failed');
    }));
    const down = mine(() => {
      if (this.online) { this.online = false; this.emit('offline'); }
      if (this.#everOpen) this.#retry();
    });
    peer.on('disconnected', down);
    peer.on('close', down);
  }

  #retry(delay = Math.min(1000 * 2 ** this.#tries++, 15000)) {
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => {
      if (this.#closed || this.online || !this.#everOpen) return;
      if (this.peer.destroyed) this.#create();
      else if (this.peer.disconnected) this.peer.reconnect();
    }, delay);
  }

  close() {
    this.#closed = true;
    this.online = false;
    clearTimeout(this.#timer);
    removeEventListener('online', this.wake);
    this.peer?.destroy();
  }
}
