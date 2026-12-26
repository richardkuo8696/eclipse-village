// 音樂、音效、旁白。用法見 README.md。
import { createEmitter } from '../shared/emitter.js';
import { INTRO, LOOPS, LINES, PERSONAL, PUBLIC, TAIL } from './sounds.js';
import { countdownFor, cuesFor, duckFor, musicFor, personalAllowed, publicPart, stageOf } from './cues.js';

const KEY = 'eclipse-village:sound';
const DEFAULTS = { on: true, musicOn: true, music: 0.6, sfx: 0.8, voice: 1 };
const RATE = 32000;        // 音樂解碼後的取樣率，省下約三分之一記憶體
const LATE = { sfx: 0.5, say: 1.5 }; // 檔案太晚下載完就不播，免得對不上畫面（秒）

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? {};
    return Object.fromEntries(Object.entries(DEFAULTS).map(([k, v]) => [k, typeof saved[k] === typeof v ? saved[k] : v]));
  } catch { return { ...DEFAULTS }; }
}

export function createAudio({ base = './assets/audio/' } = {}) {
  const events = createEmitter();
  let settings = loadSettings();
  let ctx = null;
  let bus = null;            // { music, duck, sfx, voice }
  let part = null;           // 目前的公開狀態
  let state = {};
  let wanted = null;         // 應該播放的音樂
  let playing = null;        // { name, gain, sources, next, timer }
  let narrating = null;      // { source, gain }
  const ringing = new Set(); // 這個階段還在響的公開提示，換段時淡出
  let demoRun = 0;           // demo(null) 或換階段時加一，還在下載的示範聲音就作廢
  let demoLine = 0;          // 每句新旁白加一，只有最後一句會播
  let duck = 1;
  let countdownKey = '';
  const timers = { stage: new Set(), countdown: new Set() };
  const buffers = new Map(); // 音效和旁白留著重播；音樂只留正在播的，因為解碼後很大

  // ── 載入 ──
  async function load(name, rate = ctx.sampleRate) {
    const response = await fetch(`${base}${name}.mp3`);
    if (!response.ok) throw new Error(`${name}: ${response.status}`);
    return new OfflineAudioContext(2, 1, rate).decodeAudioData(await response.arrayBuffer());
  }
  function buffer(name) {
    if (!buffers.has(name)) {
      const job = load(name);
      buffers.set(name, job);
      job.catch(() => buffers.delete(name)); // 斷線時下次再試
    }
    return buffers.get(name);
  }
  function preload() {
    if (!ctx || !settings.on || !part) return;
    const names = part.speaker ? [...PERSONAL, ...PUBLIC, ...LINES.map((l) => `say-${l}`)] : PERSONAL;
    for (const name of names) buffer(name).catch(() => {});
  }

  // ── 開關：瀏覽器要等玩家碰過畫面才准出聲 ──
  function start() {
    if (ctx) return;
    ctx = new AudioContext({ latencyHint: 'balanced' });
    const gain = (to) => { const g = ctx.createGain(); g.connect(to); return g; };
    const music = gain(ctx.destination);
    bus = { music, duck: gain(music), sfx: gain(ctx.destination), voice: gain(ctx.destination) };
    volumes();
    bus.duck.gain.value = duck;
    preload();
  }
  function awake() { return settings.on && !(document.hidden && matchMedia('(pointer: coarse)').matches); }
  function power() {
    if (!ctx) return;
    if (awake()) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); } else ctx.suspend().catch(() => {});
  }
  function onGesture() {
    if (!settings.on) return;
    if (!ctx) { start(); syncMusic(); }
    power();
  }
  const gestures = ['pointerup', 'click', 'keydown']; // iOS 不接受 pointerdown
  for (const type of gestures) addEventListener(type, onGesture, { capture: true, passive: true });
  document.addEventListener('visibilitychange', power);

  function glide(param, value, seconds = 0.15) {
    param.cancelScheduledValues(ctx.currentTime);
    param.setTargetAtTime(value, ctx.currentTime, seconds);
  }
  function volumes() {
    if (bus) for (const k of ['music', 'sfx', 'voice']) glide(bus[k].gain, settings[k] ** 1.6, 0.05); // 人耳覺得平均的曲線
  }
  function updateDuck() {
    const next = duckFor(state, !!narrating);
    events.emit('narrating', !!narrating);
    if (next === duck) return;
    const down = next < duck;
    duck = next;
    if (bus) glide(bus.duck.gain, duck, down ? 0.08 : 0.7); // 快速讓開，慢慢回來
  }

  // ── 單次播放 ──
  async function shot(name, kind) {
    if (!ctx || !awake()) return null;
    const asked = ctx.currentTime;
    const stage = part && stageOf(part);
    let data;
    try { data = await buffer(name); } catch { return null; }
    if (!ctx || ctx.currentTime - asked > LATE[kind] || (!PERSONAL.includes(name) && stage !== (part && stageOf(part)))) return null;
    return begin(data, kind);
  }
  function begin(data, kind) {
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = data;
    source.connect(gain);
    gain.connect(kind === 'say' ? bus.voice : bus.sfx);
    source.start();
    return { source, gain };
  }
  async function narrate(line) {
    hush();
    if (settings.voice === 0) return;
    const voice = await shot(`say-${line}`, 'say');
    if (!voice) return;
    speakUp(voice);
  }
  function speakUp(voice) {
    hush();
    narrating = voice;
    updateDuck();
    voice.source.onended = () => { if (narrating === voice) { narrating = null; updateDuck(); } };
  }
  function hush() {
    const old = narrating;
    narrating = null;
    if (old) { silence(old); updateDuck(); }
  }
  /** 很快淡出，直接切斷會有爆音 */
  function silence({ source, gain }) {
    source.onended = null;
    glide(gain.gain, 0, 0.04);
    source.stop(ctx.currentTime + 0.25);
  }
  async function cue(name) {
    const sound = await shot(name, 'sfx');
    if (sound) keep(sound);
  }
  function keep(sound) {
    ringing.add(sound);
    sound.source.onended = () => ringing.delete(sound);
  }
  function quiet() { ringing.forEach(silence); ringing.clear(); }

  // ── 示範：教學動畫自己決定什麼時候播，不看遊戲階段 ──
  const running = () => ctx?.state === 'running' && awake();
  async function demo(name) {
    if (name === null) { demoRun++; hush(); quiet(); return; }
    const line = name.startsWith('say-');
    if (!(line ? [...LINES, ...INTRO].includes(name.slice(4)) : PUBLIC.includes(name))) throw new Error(`沒有這個聲音：${name}`);
    if (line) { demoLine++; hush(); }
    if (!ctx || !awake() || (line && settings.voice === 0)) return;
    for (const n of INTRO) buffer(`say-${n}`).catch(() => {});
    const mine = [demoRun, demoLine];
    const asked = performance.now();
    let data;
    try { data = await buffer(name); } catch { return; }
    // 剛點下去時音訊引擎可能還在啟動；一直沒啟動就是瀏覽器不准，安靜跳過
    for (let i = 0; i < 6 && !running(); i++) await new Promise((r) => setTimeout(r, 50));
    const late = performance.now() - asked > LATE[line ? 'say' : 'sfx'] * 1000;
    if (!running() || late || mine[0] !== demoRun || (line && mine[1] !== demoLine)) return;
    if (line) speakUp(begin(data, 'say')); else keep(begin(data, 'sfx'));
  }

  // ── 音樂 ──
  function setMusic(name) { wanted = name; syncMusic(); }
  async function syncMusic() {
    if (!ctx) return;
    const name = settings.on && settings.musicOn && settings.music > 0 ? wanted : null;
    if ((playing?.name ?? null) === name) return;
    stopMusic();
    if (!name) return;
    const track = playing = { name, gain: ctx.createGain(), sources: new Set(), next: 0, timer: 0 };
    track.gain.gain.value = 0;
    track.gain.connect(bus.duck);
    let data;
    try { data = await load(name, RATE); } catch {
      if (playing === track) { playing = null; setTimeout(syncMusic, 5000); }
      return;
    }
    if (playing !== track) return;
    track.next = ctx.currentTime + 0.05;
    track.gain.gain.setTargetAtTime(1, track.next, 0.5);
    const queue = () => {
      while (track.next < ctx.currentTime + 4) {
        const source = ctx.createBufferSource();
        source.buffer = data;
        source.connect(track.gain);
        source.start(track.next);
        source.onended = () => { track.sources.delete(source); source.disconnect(); };
        track.sources.add(source);
        track.next += LOOPS[name];
      }
    };
    queue();
    track.timer = setInterval(queue, 1000);
  }
  function stopMusic() {
    const old = playing;
    playing = null;
    if (!old) return;
    clearInterval(old.timer);
    glide(old.gain.gain, 0, 0.35);
    for (const s of old.sources) s.stop(ctx.currentTime + 2);
    setTimeout(() => old.gain.disconnect(), 2500);
  }

  // ── 排程 ──
  function clear(group) { timers[group].forEach(clearTimeout); timers[group].clear(); }
  function schedule(cues, group) {
    for (const { type, name, at } of cues) {
      const id = setTimeout(() => {
        timers[group].delete(id);
        if (type === 'sfx') cue(name); else if (type === 'say') narrate(name); else setMusic(name);
      }, at * 1000);
      timers[group].add(id);
    }
  }

  return {
    /** 每次狀態改變就呼叫：store.subscribe(audio.update) */
    update(nextState) {
      state = nextState;
      const next = publicPart(state);
      const prev = part;
      part = next;
      const moved = !prev || stageOf(prev) !== stageOf(next) || prev.speaker !== next.speaker;
      if (moved) {
        clear('stage');
        hush(); // 大家都看完會提早換段，上一段的聲音要先停
        quiet();
        demoRun++;
        setMusic(musicFor(next));
      }
      schedule(cuesFor(prev, next), 'stage');
      const key = `${stageOf(next)}:${next.speaker}:${Math.round((next.endsAt ?? 0) / 500)}`;
      if (key !== countdownKey) {
        countdownKey = key;
        clear('countdown');
        schedule(countdownFor(next), 'countdown');
      }
      if (prev && prev.speaker !== next.speaker) preload();
      updateDuck();
    },
    /** 自己操作的聲音，只接受 PERSONAL 裡的名稱 */
    play(name) {
      if (!PERSONAL.includes(name)) throw new Error(`不是操作音效：${name}`);
      if (personalAllowed(part)) shot(name, 'sfx');
    },
    /** 教學動畫用：demo('say-intro-open')、demo('nightfall')。新旁白會停掉上一句，demo(null) 全部停止 */
    demo,
    get settings() { return { ...settings }; },
    /** set({ on, musicOn, music, sfx, voice })，音量 0..1。musicOn 只關背景音樂。會記在這台裝置 */
    set(patch) {
      settings = { ...settings, ...patch };
      try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* 無痕模式 */ }
      if (settings.on) onGesture();
      volumes();
      syncMusic();
      preload();
      if (!settings.on) hush();
      power();
      events.emit('settings', { ...settings });
    },
    on: events.on,
    destroy() {
      clear('stage'); clear('countdown'); hush(); stopMusic();
      for (const type of gestures) removeEventListener(type, onGesture, { capture: true });
      document.removeEventListener('visibilitychange', power);
      ctx?.close();
      ctx = null;
    },
  };
}

export { LOOPS, TAIL };
