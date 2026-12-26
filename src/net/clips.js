// 語音訊息的錄音與播放，以及用裝置內建語音唸字。
import { Emitter, NetError, randomString } from './util.js';
import { micError } from './voice.js';

const MAX_MS = 15000;
// mp4 放前面：iPhone 舊版播不了 webm。
const TYPES = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'];

function toBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result.slice(r.result.indexOf(',') + 1));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

/**
 * start() 開始錄音（第一次會詢問麥克風權限，失敗丟出 NetError）
 * stop()  回傳 { clipId, mime, data, ms }；錄不到半秒回傳 null
 * cancel() 放棄；play(clip) 播放，播完才 resolve；stopPlaying()
 * 事件：limit（錄滿 15 秒，錄音已停，請呼叫 stop() 取得內容）
 */
export function createClipRecorder() {
  const events = new Emitter();
  let session = null;
  let playing = null;

  const release = (s) => { clearTimeout(s.timer); s.stream?.getTracks().forEach((t) => t.stop()); };

  function stopPlaying() { playing?.(); }

  return {
    on: events.on.bind(events),
    get recording() { return !!session; },

    async start() {
      if (session) return;
      const mime = globalThis.MediaRecorder && TYPES.find((t) => MediaRecorder.isTypeSupported(t));
      if (!mime) throw new NetError('unsupported');
      stopPlaying();
      const s = session = { chunks: [] };
      try {
        s.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: 'all', noiseSuppression: true } });
        if (session !== s) return release(s); // 授權視窗還開著就放開按鈕了
        s.recorder = new MediaRecorder(s.stream, { mimeType: mime, audioBitsPerSecond: 32000 });
      } catch (err) {
        if (session === s) session = null;
        release(s);
        throw new NetError(micError(err));
      }
      s.done = new Promise((resolve) => { s.recorder.onstop = resolve; });
      s.recorder.ondataavailable = (e) => { if (e.data.size) s.chunks.push(e.data); };
      s.recorder.start();
      s.startedAt = performance.now();
      s.timer = setTimeout(() => {
        s.ms = MAX_MS;
        if (s.recorder.state !== 'inactive') s.recorder.stop();
        events.emit('limit');
      }, MAX_MS);
    },

    async stop() {
      const s = session;
      session = null;
      if (!s?.recorder) return null;
      const ms = s.ms ?? Math.round(performance.now() - s.startedAt);
      if (s.recorder.state !== 'inactive') s.recorder.stop();
      await s.done;
      release(s);
      if (ms < 500 || !s.chunks.length) return null;
      const mime = s.recorder.mimeType || s.chunks[0].type;
      return { clipId: randomString(12), mime, data: await toBase64(new Blob(s.chunks, { type: mime })), ms };
    },

    cancel() {
      const s = session;
      session = null;
      if (!s) return;
      if (s.recorder && s.recorder.state !== 'inactive') s.recorder.stop();
      release(s);
    },

    play(clip) {
      stopPlaying();
      const bytes = Uint8Array.from(atob(clip.data), (c) => c.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: clip.mime }));
      const audio = new Audio(url);
      return new Promise((resolve, reject) => {
        const finish = (err) => {
          if (playing !== end) return;
          playing = null;
          audio.pause();
          URL.revokeObjectURL(url);
          if (err) reject(err); else resolve();
        };
        const end = playing = () => finish();
        audio.onended = end;
        audio.onerror = () => finish(new Error('播放失敗'));
        audio.play().catch(finish);
      });
    },

    stopPlaying,
  };
}

function hash(seed) {
  let h = 0;
  for (const c of String(seed)) h = (h * 31 + c.codePointAt(0)) >>> 0;
  return h;
}

/** 用裝置內建的中文語音唸出來。同一個 voiceSeed 每次聲線相同。唸完 resolve，不支援就直接結束。 */
export function speak(text, { voiceSeed = '', volume = 1 } = {}) {
  const synth = globalThis.speechSynthesis;
  if (!synth || !text) return Promise.resolve();
  const voices = synth.getVoices();
  const tw = voices.filter((v) => /^zh[-_](TW|Hant)/i.test(v.lang));
  const pool = tw.length ? tw : voices.filter((v) => /^(zh|cmn)/i.test(v.lang));
  const h = hash(voiceSeed);
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-TW';
  if (pool.length) u.voice = pool[h % pool.length];
  u.pitch = voiceSeed ? 0.75 + ((h >>> 4) % 8) * 0.09 : 1;
  u.rate = voiceSeed ? 0.95 + ((h >>> 8) % 5) * 0.06 : 1;
  u.volume = volume;
  return new Promise((resolve) => {
    // 有些手機不會觸發結束事件，用字數估一個上限。
    const timer = setTimeout(resolve, 3000 + text.length * 400);
    u.onend = u.onerror = () => { clearTimeout(timer); resolve(); };
    synth.speak(u);
  });
}

export function stopSpeaking() { globalThis.speechSynthesis?.cancel(); }
