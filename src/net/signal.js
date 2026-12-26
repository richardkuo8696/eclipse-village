// 包住 PeerJS：連上配對服務，斷線後自動接回。
import { Peer } from 'peerjs';
import { Emitter, NetError } from './util.js';

// 先找直連路徑，兩邊網路都不允許直連時才繞道轉接主機。
// 轉接用 ExpressTURN 免費方案（每月 1 TB，主機在歐洲，繞道時聲音約慢 0.2 秒）。
// 靜態網頁藏不住帳密，這組只能用來轉接；被濫用時到它的 Dashboard 按 Refresh Credentials，再更新這裡。
// PeerJS 內建的轉接主機已停用，不要改回去。
const ICE = {
  iceServers: [
    { urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] },
    {
      urls: ['turn:free.expressturn.com:3478', 'turn:free.expressturn.com:3478?transport=tcp'],
      username: '000000002113640462',
      credential: 'IrEW3/kyTOs2ydOv5jXgka070OI=',
    },
  ],
};

/**
 * 事件：
 *   open(id)、offline、connection(conn)、call(call)、peer-unavailable
 * 配對服務斷線不影響已經連上的玩家，只是暫時不能有新的人加入。
 */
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
    const peer = new Peer(this.#makeId(), { debug: 0, ...this.#options, config: { ...ICE, ...this.#options?.config } });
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
