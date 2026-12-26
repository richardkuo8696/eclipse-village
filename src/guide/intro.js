// 開場教學動畫。借用首頁的 3D 村莊，由村裡的人把一局演一遍。沒有聲音、不看字也看得懂。
// 劇本是資料：每一段有圖示、一句話和幾個拍子。跳到下一段時，這一段剩下的變化會一次補上，畫面不會停在一半。
import { ROLES } from '../shared/roles.js';
import { KILL } from '../shared/reveal.js';
import { botEffect } from '../shared/effects.js';
import { theme } from '../scene/theme.js';
import { icon } from './icons.js';

const CAST = [
  { id: 'me', name: '你' }, { id: 'chai', name: '阿柴' }, { id: 'deer', name: '小鹿' }, { id: 'wheat', name: '麥子' },
  { id: 'stone', name: '石頭' }, { id: 'almond', name: '杏仁' }, { id: 'lamp', name: '阿燈' },
];
const NIGHT = ['calm', '夜晚'], DAY = ['sun', '白天'], VOTE = ['tap', '投票'];
/** 大家走到 to 身邊，舉手投他 */
const allVote = (to, ids) => ({ visits: Object.fromEntries(ids.filter((id) => id !== to).map((id) => [id, to])), raise: ids.filter((id) => id !== to) });
const gather = { visits: {}, raise: [] };

// 一個拍子能改的東西：
//   一直留著的：sky 天空、chip 左上角的時段、sleep 睡著、faces 頭上的身分、visits 走去找誰、raise 舉手、out 出局
//   這一段才有的：card 大張的身分牌、ring 光圈和手指、says 對話泡泡、swap 兩個身分互換
//   只發生一次的：fly 走進村子、cine 運鏡、kill 出局演出、fx 個人特效、cue 音效
const TOGETHER = ['me', 'chai', 'deer', 'wheat', 'stone'];
const SHORT = {
  cast: TOGETHER,
  shots: [
    { sec: 5, voice: 'open', icon: 'werewolf', line: '村子裡，\n有人是狼人。', beats: [[0.3, { fly: true }]] },
    { sec: 5.4, voice: 'card', icon: 'person', line: '每個人都有祕密身分，\n只有自己看得到。', beats: [
      [0, { faces: { me: 'back', chai: 'back', deer: 'back', wheat: 'back', stone: 'back' } }], [0.9, { card: 'seer' }], [5, { faces: { me: 'seer' } }]] },
    { sec: 5.6, voice: 'tap', icon: 'calm', line: '天黑了。\n照畫面說的，點一個人。', beats: [
      [0, { sky: 'night', chip: NIGHT, sleep: true, cue: 'nightfall' }], [1.8, { ring: 'wheat' }]] },
    { sec: 4.6, voice: 'look', icon: 'seer', line: '點了他，就看到，\n他是狼人！', beats: [
      [0, { ring: 'wheat', cue: 'vision' }], [0.6, { faces: { me: 'seer', wheat: 'werewolf' } }]] },
    { sec: 6.4, voice: 'swap', icon: 'trickster', line: '小心！\n身分會被偷偷換走。', beats: [
      [0, { faces: { me: 'seer', wheat: 'werewolf', deer: 'villager', chai: 'trickster' }, raise: ['chai'] }],
      [2, { swap: ['wheat', 'deer'], cue: 'swap' }], [3.8, { swap: null, faces: { me: 'seer', deer: 'werewolf', wheat: 'villager', chai: 'trickster' }, raise: [] }]] },
    { sec: 7, voice: 'talk', icon: 'chat', line: '天亮了。大家一起討論，\n誰是狼人？', beats: [
      [0, { sky: 'day', chip: DAY, sleep: false, faces: {}, cue: 'dawn' }], [1.2, { says: { me: '麥子是狼人！' } }], [3.2, { says: { me: '麥子是狼人！', chai: '我把麥子和小鹿換了！' } }]] },
    { sec: 8.8, voice: 'vote', icon: 'tap', line: '投票。\n點現在是狼人的那個人。', beats: [
      [0, { sky: 'vote', chip: VOTE, ring: 'deer', cue: 'vote-open' }], [1.6, allVote('deer', TOGETHER)], [4.6, gather],
      [5.2, { ring: null, out: ['deer'], kill: ['deer', 'vote', '真正的狼人是他！'], cue: 'kill-vote' }], [5.2 + KILL.end, { faces: { deer: 'werewolf' } }]] },
    { sec: 5, voice: 'end', icon: 'villager', line: '投中狼人，\n村民就贏了！', beats: [
      [0, { sky: 'dawn', chip: null, faces: { deer: 'werewolf' }, raise: ['me', 'chai', 'wheat', 'stone'], cine: 'win', fx: ['me', 'chai', 'wheat', 'stone'], cue: 'win-village' }]] },
  ],
  ends: [['villager', '投中狼人', '村民贏'], ['werewolf', '沒投中狼人', '狼人贏']],
};

const ALL = CAST.map((p) => p.id);
const without = (...gone) => ALL.filter((id) => !gone.includes(id));
const WOLVES = { stone: 'werewolf', lamp: 'werewolf' };
const LONG = {
  cast: ALL,
  shots: [
    { sec: 5, voice: 'l-open', icon: 'calm', line: '狼人殺，\n要玩好幾個晚上。', beats: [[0.3, { fly: true }]] },
    { sec: 6.2, voice: 'l-wolf', icon: 'werewolf', line: '晚上，\n狼人會偷偷咬一個人。', beats: [
      [0, { sky: 'night', chip: NIGHT, sleep: true, cue: 'nightfall' }], [1.4, { sleep: ['me', 'chai', 'deer', 'wheat', 'almond'], faces: WOLVES }], [2.8, { ring: 'chai' }]] },
    { sec: 5.6, voice: 'l-help', icon: 'seer', line: '其他人在夜裡，\n用自己的能力幫忙。', beats: [
      [0, { sleep: ALL.filter((id) => id !== 'me'), faces: { me: 'seer' } }], [1, { ring: 'stone' }], [3.2, { ring: 'stone', faces: { me: 'seer', stone: 'werewolf' }, cue: 'vision' }]] },
    { sec: 7.6, voice: 'l-dawn', icon: 'sun', line: '天亮了，\n有人出局。', beats: [
      [0, { sky: 'dawn', chip: DAY, sleep: false, faces: {}, cine: 'dawn', cue: 'dawn' }],
      [3.4, { out: ['chai'], kill: ['chai', 'bite', '昨晚出局了'], cue: 'kill-bite' }], [3.4 + KILL.end, { faces: { chai: 'villager' } }]] },
    { sec: 6.4, voice: 'l-talk', icon: 'chat', line: '大家一起討論，\n誰是狼人？', beats: [
      [0, { sky: 'day', faces: {} }], [0.9, { says: { me: '石頭是狼人！' } }], [2.9, { says: { me: '石頭是狼人！', stone: '我是好人！' } }]] },
    { sec: 8.8, voice: 'l-vote', icon: 'tap', line: '投票。\n票最多的人出局。', beats: [
      [0, { sky: 'vote', chip: VOTE, ring: 'stone', cue: 'vote-open' }], [1.6, allVote('stone', without('chai'))], [4.6, gather],
      [5.2, { ring: null, out: ['chai', 'stone'], kill: ['stone', 'vote', '他是狼人！'], cue: 'kill-vote' }], [5.2 + KILL.end, { faces: { stone: 'werewolf' } }]] },
    { sec: 11, voice: 'l-again', icon: 'replay', line: '然後又天黑了，\n再來一夜。', beats: [
      [0, { sky: 'night', chip: NIGHT, sleep: ['me', 'deer', 'wheat', 'almond'], faces: { lamp: 'werewolf' }, cue: 'nightfall' }], [1.4, { ring: 'wheat' }],
      [3.8, { sky: 'dawn', chip: DAY, sleep: false, ring: null, faces: {}, out: ['chai', 'stone', 'wheat'], cue: 'dawn' }],
      [5, { sky: 'vote', chip: VOTE, ...allVote('lamp', without('chai', 'stone', 'wheat')) }], [6.8, gather],
      [7.4, { out: ['chai', 'stone', 'wheat', 'lamp'], kill: ['lamp', 'vote', '最後的狼人出局！'], cue: 'kill-vote' }], [7.4 + KILL.end, { faces: { lamp: 'werewolf' } }]] },
    { sec: 5, voice: 'l-end', icon: 'villager', line: '狼人全部出局，\n村民贏了！', beats: [
      [0, { sky: 'dawn', chip: null, raise: ['me', 'deer', 'almond'], cine: 'win', fx: ['me', 'deer', 'almond'], cue: 'win-village' }]] },
  ],
  ends: [['villager', '狼人全部出局', '村民贏'], ['werewolf', '狼人和其他人一樣多', '狼人贏']],
  lastVoice: 'l-lose',
};
export const INTROS = { short: SHORT, long: LONG };
export const introSeconds = (mode) => INTROS[mode].shots.reduce((sum, s) => sum + s.sec, 0);

const SHOT_ONLY = { card: null, ring: null, says: {}, swap: null };
const ONCE = ['fly', 'cine', 'kill', 'fx', 'cue'];
const EMPTY = { sky: 'dusk', chip: null, sleep: false, faces: {}, visits: {}, raise: [], out: [], ...SHOT_ONLY };

/** 演到第 shot 段的第 sec 秒時，畫面該是什麼樣子。純函式，方便測試 */
export function stateAt(mode, shot, sec = Infinity) {
  let s = EMPTY;
  INTROS[mode].shots.slice(0, shot + 1).forEach(({ beats }, i) => {
    s = { ...s, ...SHOT_ONLY };
    for (const [at, patch] of beats) if (i < shot || at <= sec) s = { ...s, ...patch };
  });
  return Object.fromEntries(Object.keys(EMPTY).map((k) => [k, s[k]]));
}

/**
 * layer：放字幕的地方。scene：首頁的 3D 村莊。
 * kill(id, kind, [名字, 說明])：由介面演出局，stopKill() 收掉演到一半的。sound(名稱或 null)：旁白與音效。
 * voiced：旁白沒有被關掉。瀏覽器要等玩家碰過畫面才准出聲，所以第一下是打開旁白、從頭看，之後才是看下一段。
 * onEnd()：看完或跳過，只會呼叫一次。之後由介面把首頁還原。
 */
export function createIntro({ layer, scene, mode = 'short', voiced = false, kill = () => {}, stopKill = () => {}, sound = () => {}, onEnd = () => {} }) {
  const film = INTROS[mode];
  const cast = CAST.filter((p) => film.cast.includes(p.id));
  const el = document.createElement('div');
  el.className = 'ev-intro';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', '教學動畫');
  el.innerHTML = `<div class="in-tags" aria-hidden="true">${cast.map((p) => `<div class="tag ${p.id === 'me' ? 'me' : ''}" data-id="${p.id}"><div class="stack"><div class="bub" hidden></div><div class="in-face"></div><div class="nm">${p.name}</div></div></div>`).join('')}</div>
    <div class="in-ring" hidden><i></i><span class="ev-hand tap">${icon('tap')}</span></div>
    <div class="in-card" hidden><div><span class="back">${icon('calm')}</span><span class="front"><img alt=""><b></b></span></div></div>
    <button type="button" class="in-next" aria-label="下一段"></button>
    <div class="in-chip" hidden></div>
    <button type="button" class="in-skip">跳過</button>
    <div class="in-say"><div class="in-dots" aria-hidden="true">${film.shots.map(() => '<i></i>').join('')}</div><p role="status"></p><small></small></div>
    <div class="in-end" hidden><ul>${film.ends.map(([pic, when, who]) => `<li>${icon(pic)}<span>${when}</span><b>${who}</b></li>`).join('')}</ul>
      <div class="row"><button type="button" class="in-again">${icon('replay')}再看一次</button><button type="button" class="in-done">${icon('play')}我會了</button></div></div>`;
  const $ = (q) => el.querySelector(q);
  const tags = [...el.querySelectorAll('.tag')].map((tag) => ({ id: tag.dataset.id, tag, stack: tag.firstElementChild, bub: tag.querySelector('.bub'), face: tag.querySelector('.in-face') }));
  const dots = [...el.querySelectorAll('.in-dots i')];
  const ring = $('.in-ring'), card = $('.in-card'), chip = $('.in-chip');

  let now = EMPTY;
  let shot = -1, sec = 0, beat = 0, clock = null, swapAt = 0, over = false;
  for (const id of ['seer', 'werewolf', 'villager', 'trickster']) new Image().src = theme.roleFace(id);
  new Image().src = theme.roleImage('seer');

  const asleep = (id) => (Array.isArray(now.sleep) ? now.sleep.includes(id) : now.sleep) && !now.out.includes(id);
  function show(next) {
    const old = now;
    now = next;
    if (now.sky !== old.sky) scene.setSky(now.sky);
    if (now.visits !== old.visits) scene.setVisits(now.visits);
    if (now.swap && !old.swap) swapAt = sec;
    const talker = Object.keys(now.says).at(-1);
    for (const { id, tag, bub, face } of tags) {
      const gone = now.out.includes(id), role = now.faces[id], text = now.says[id] ?? '';
      scene.setPerson(id, { sleep: asleep(id) ? 1 : 0, raise: !gone && now.raise.includes(id) ? 1 : 0, out: gone ? 1 : 0, talk: talker === id ? 0.7 : 0, pop: now.ring === id || talker === id ? 1 : 0 });
      scene.lookAt(id, talker && talker !== id ? talker : null);
      tag.classList.toggle('gone', gone);
      if (bub.textContent !== text) { bub.textContent = text; bub.hidden = !text; }
      if (face.dataset.role !== (role ?? '')) {
        face.dataset.role = role ?? '';
        face.className = `in-face ${role === 'back' ? 'back' : ROLES[role]?.team ?? ''}`;
        face.innerHTML = role === 'back' ? icon('calm') : role ? `<img src="${theme.roleFace(role)}" alt=""><b>${ROLES[role].name}</b>` : '';
      }
    }
    ring.hidden = !now.ring;
    if (now.card !== old.card) {
      card.hidden = !now.card;
      if (now.card) { card.querySelector('img').src = theme.roleImage(now.card); card.querySelector('b').textContent = ROLES[now.card].name; }
    }
    if (now.chip !== old.chip) { chip.hidden = !now.chip; chip.innerHTML = now.chip ? `${icon(now.chip[0])}${now.chip[1]}` : ''; }
  }
  /** 一個拍子。skipping 時只補上結果，不演只發生一次的東西 */
  function play(patch, skipping) {
    show(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, k in patch ? patch[k] : now[k]])));
    if (patch.fly && scene.shot === 'home') scene.setShot('ring', { cut: skipping }); else if (patch.fly && !skipping) scene.cine('deal'); // 重看時已經在村子裡
    if (skipping) return;
    if (patch.cue) sound(patch.cue);
    if (patch.cine) scene.cine(patch.cine);
    if (patch.kill) { const [id, kind, why] = patch.kill; kill(id, kind, [cast.find((p) => p.id === id).name, why]); hush = sec + KILL.end; }
    for (const id of patch.fx ?? []) scene.fx(id, 'win', botEffect(film.cast.indexOf(id)), 0.3);
  }
  let mute = false; // 還不能出聲，等第一下
  function wait(on) {
    mute = on;
    el.classList.toggle('mute', on);
    $('.in-say small').textContent = on ? '點一下，打開旁白' : '點一下，看下一段';
  }
  wait(voiced && navigator.userActivation?.hasBeenActive === false);
  // 等的時候先下載旁白，點下去才能馬上出聲
  if (mute) for (const { voice } of film.shots) fetch(`./assets/audio/say-intro-${voice}.mp3`, { priority: 'low' }).catch(() => {});
  let hush = 0; // 演出局時收起字幕和名牌

  function enter(next) {
    const last = film.shots[shot];
    if (last) while (beat < last.beats.length) play(last.beats[beat++][1], true);
    if (hush > sec) stopKill();
    if (shot >= 0) scene.endCine();
    shot = next; sec = 0; beat = 0; hush = 0;
    const s = film.shots[shot];
    if (!s) { finish(); return; }
    show({ ...now, ...SHOT_ONLY });
    sound(`say-intro-${s.voice}`);
    $('.in-say p').innerHTML = `${icon(s.icon)}<span>${s.line}</span>`;
    dots.forEach((d, i) => { d.className = i < shot ? 'past' : i === shot ? 'on' : ''; });
    step(0);
  }
  function finish() {
    el.classList.add('done');
    $('.in-end').hidden = false;
    if (film.lastVoice) sound(`say-intro-${film.lastVoice}`);
    $('.in-done').focus({ preventScroll: true });
  }
  function step(dt) {
    const s = film.shots[shot];
    if (!s) return;
    sec += dt;
    while (beat < s.beats.length && s.beats[beat][0] <= sec) play(s.beats[beat++][1], false);
    dots[shot].style.setProperty('--k', Math.min(1, sec / s.sec));
    if (sec >= s.sec) enter(shot + 1);
  }

  /** 名牌、光圈跟著 3D 裡的人走。用場景自己的時鐘，手機跑慢時字幕也不會搶先 */
  function follow(t) {
    if (over) return;
    if (clock !== null) step(Math.min(0.5, t - clock));
    clock = t;
    el.classList.toggle('killing', hush > sec);
    const heads = {};
    for (const { id, tag, stack } of tags) {
      const a = scene.headOf(id);
      tag.style.visibility = a && !scene.flying ? 'visible' : 'hidden';
      if (!a) continue;
      const scale = Math.max(0.78, Math.min(1.2, a.r / 28)), half = (stack.offsetWidth / 2) * scale + 4;
      heads[id] = { x: Math.max(half, Math.min(innerWidth - half, a.x)), y: Math.max(a.y, stack.offsetHeight * scale + 4) };
      tag.style.transform = `translate(${heads[id].x}px, ${heads[id].y}px)`;
      tag.style.zIndex = Math.round(a.y) + (now.says[id] ? 1000 : 0);
      stack.style.setProperty('--s', scale);
    }
    // 兩個身分在空中交換位置，走一上一下的弧線
    const k = now.swap ? Math.min(1, (sec - swapAt) / 1.6) : 0, e = k * k * (3 - 2 * k);
    for (const { id, face } of tags) {
      const i = now.swap?.indexOf(id) ?? -1, from = heads[id], to = heads[now.swap?.[1 - i]];
      face.style.transform = i >= 0 && from && to ? `translate(${(to.x - from.x) * e}px, ${(to.y - from.y) * e + (i ? 1 : -1) * Math.sin(Math.PI * k) * 54}px) scale(${1 + Math.sin(Math.PI * k) * 0.35})` : '';
    }
    const at = now.ring && !scene.flying && scene.anchorOf(now.ring);
    ring.style.visibility = at ? 'visible' : 'hidden';
    if (at) { ring.style.transform = `translate(${at.x}px, ${at.y}px)`; ring.style.setProperty('--r', `${Math.max(30, at.r)}px`); }
  }

  function close() {
    if (over) return;
    over = true;
    off();
    document.removeEventListener('keydown', keys);
    stopKill();
    sound(null);
    el.remove();
    onEnd();
  }
  function start() {
    el.classList.remove('done');
    $('.in-end').hidden = true;
    dots.forEach((d) => d.style.removeProperty('--k'));
    shot = -1;
    show(EMPTY);
    enter(0);
  }
  const keys = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', keys);
  $('.in-next').addEventListener('click', () => { if (mute) { wait(false); start(); } else if (film.shots[shot]) enter(shot + 1); });
  $('.in-skip').addEventListener('click', close);
  $('.in-done').addEventListener('click', close);
  $('.in-again').addEventListener('click', () => { wait(false); start(); });
  layer.append(el);
  scene.setPlayers(cast, 'me');
  for (const { id, tag } of tags) tag.style.setProperty('--c', scene.colorOf(id));
  const off = scene.onFrame(follow);
  start();
  return { close, get shot() { return shot; }, jump: enter };
}
