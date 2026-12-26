// 每個角色的無文字能力動畫。舞台 240x180：
//   A（左上）、B（右上）是別人，ME（下方中央，亮色）是你，月池三張牌在中間。
// 每個動畫有一格 poster：停住不動時也要能看懂。
import { createScene, ramp, pulse, arc, clamp } from './scene.js';
import { ROLES, TEAMS } from '../shared/roles.js';

const A = [48, 46], B = [192, 46], ME = [120, 130];
const CA = [48, 88], CB = [192, 88], CM = [166, 140];
const POOL = [[88, 66], [120, 66], [152, 66]];

const people = (s, { a = {}, b = {}, me = {}, camp = 'village' } = {}) => {
  s.person('a', ...A, a); s.person('b', ...B, b); s.person('me', ...ME, { c: camp, s: 1.25, ...me });
};
/** 手移過去、按下、離開。回傳按下後的亮度 */
const tap = (s, p, t, at) => {
  const o = pulse(t, at - 0.5, at + 0.45);
  if (o > 0) s.hand(p[0], p[1], { o, press: pulse(t, at - 0.15, at + 0.2, 0.12) });
  return ramp(t, at, at + 0.15);
};
const swap = (p, q, k, lift) => [arc(p, q, k, lift), arc(q, p, k, lift)];

/** 對外每段一律 4 秒：同桌的人不能從動畫長短猜出角色 */
export const DEMO_SECONDS = 4;

export const DEMOS = {
  werewolf: { dur: 3, poster: 1.7, draw(s, t) {
    const k = ramp(t, 0.5, 1);
    people(s, { camp: 'wolf', a: { c: k > 0.5 ? 'wolf' : 'person' }, b: { eyes: 'closed' } });
    s.link('l', [98, 104], [66, 68], { k, c: 'wolf', dash: '1 9' });
    s.icon('wa', 'werewolf', A[0], A[1] + 46, { size: 32, c: 'wolf', o: k });
    s.icon('wm', 'werewolf', CM[0], 136, { size: 32, c: 'wolf' });
  } },
  hushwolf: { dur: 3.4, poster: 2.1, draw(s, t) {
    people(s, { camp: 'wolf' });
    const k = tap(s, A, t, 0.9);
    s.ring('r', ...A, { r: 34, o: pulse(t, 0.9, 1.5) });
    s.icon('talk', 'chat', 92, 34, { size: 34, o: 1 - k });
    s.icon('hush', 'hushwolf', 92, 34, { size: 38, c: 'wolf', o: k });
    s.icon('talkb', 'chat', 148, 34, { size: 34 });
    s.ring('time', 92, 34, { r: 26, k: 1 - ramp(t, 1.4, 3.3), c: 'wolf', o: k, w: 3 });
  } },
  minion: { dur: 3, poster: 1.7, draw(s, t) {
    const k = ramp(t, 0.5, 1.1);
    people(s, { camp: 'wolf', a: { c: k > 0.5 ? 'wolf' : 'person', eyes: 'closed' }, b: { eyes: 'closed' } });
    s.link('l', [98, 104], [66, 68], { k, c: 'accent', head: true });
    s.icon('wa', 'werewolf', A[0], A[1] + 46, { size: 32, c: 'wolf', o: k });
    s.icon('eye', 'eye', CM[0], 130, { size: 30, c: 'accent' });
  } },
  seer: { dur: 3.2, poster: 2, draw(s, t) {
    people(s); s.card('cb', ...CB);
    const flip = ramp(t, 1.05, 1.5) * (1 - ramp(t, 2.7, 3.1));
    s.card('ca', ...CA, { face: 'werewolf', c: 'wolf', flip, s: 1 + 0.35 * flip, glow: pulse(t, 0.9, 2.8) });
    s.link('l', [104, 104], [70, 92], { k: ramp(t, 0.95, 1.2), o: pulse(t, 0.95, 2.8), dash: '1 9' });
    s.icon('eye', 'seer', CM[0], 130, { size: 32, c: 'accent' });
    tap(s, CA, t, 0.9);
  } },
  thief: { dur: 4, poster: 1.5, draw(s, t) {
    people(s); s.card('cb', ...CB);
    const k = ramp(t, 1.1, 1.9), [ca, cm] = swap(CA, CM, k, 24);
    const flip = ramp(t, 2.2, 2.6) * (1 - ramp(t, 3.6, 3.9));
    s.card('cm', ...cm); s.card('ca', ...ca, { face: 'werewolf', c: 'wolf', flip, s: 1 + 0.3 * flip, glow: pulse(t, 0.9, 3.7) });
    tap(s, CA, t, 0.9);
  } },
  trickster: { dur: 3.6, poster: 2.05, draw(s, t) {
    people(s);
    const k = ramp(t, 1.7, 2.5), [ca, cb] = swap(CA, CB, k, 12);
    s.card('ca', ...ca, { glow: pulse(t, 0.7, 2.9) }); s.card('cb', ...cb, { glow: pulse(t, 1.4, 2.9) });
    s.icon('sw', 'trickster', CM[0] + 4, 134, { size: 32, c: 'accent' });
    tap(s, CA, t, 0.7); tap(s, CB, t, 1.4);
  } },
  drunk: { dur: 3.6, poster: 2.4, draw(s, t) {
    s.person('me', ...ME, { c: 'village', s: 1.25, eyes: t > 2 ? 'closed' : 'open' });
    const P = [[80, 52], [120, 52], [160, 52]];
    const k = ramp(t, 1.1, 1.9), [cp, cm] = swap(P[1], CM, k, 24);
    s.card('p0', ...P[0]); s.card('p2', ...P[2]); s.card('cm', ...cm); s.card('p1', ...cp, { glow: pulse(t, 0.9, 3.3) });
    s.text('q', '?', CM[0] + 32, CM[1] - 6, { size: 36, c: 'accent', o: pulse(t, 2, 3.5) });
    tap(s, P[1], t, 0.9);
  } },
  insomniac: { dur: 3.6, poster: 2.4, draw(s, t) {
    const k = ramp(t, 0.2, 1.6);
    s.icon('moon', 'calm', 40 + 80 * k, 66 - 40 * Math.sin(k * 1.6), { size: 30, o: 1 - ramp(t, 1.4, 1.7) });
    s.icon('sun', 'sun', 120, 30, { size: 38, c: 'accent', o: ramp(t, 1.5, 1.8) });
    s.person('me', 92, 120, { c: 'village', s: 1.4 });
    const flip = ramp(t, 1.9, 2.3) * (1 - ramp(t, 3.2, 3.5));
    s.card('cm', 152, 122, { face: 'insomniac', flip, s: 1.35, glow: flip });
    s.link('l', [112, 104], [128, 110], { k: flip, dash: '1 8' });
  } },
  twins: { dur: 3, poster: 1.7, draw(s, t) {
    const k = ramp(t, 0.5, 1);
    people(s, { b: { eyes: 'closed' }, a: { c: k > 0.5 ? 'village' : 'person' } });
    s.link('l', [98, 104], [66, 68], { k, dash: '1 9' });
    s.icon('wa', 'twins', A[0], A[1] + 46, { size: 32, c: 'accent', o: k });
    s.icon('wm', 'twins', CM[0], 136, { size: 32, c: 'accent' });
  } },
  hunter: { dur: 3.6, poster: 1.75, draw(s, t) {
    const f = ramp(t, 1, 1.4), g = ramp(t, 2.1, 2.5);
    people(s, { a: { fall: g }, me: { fall: f } });
    s.link('v', [174, 70], [142, 104], { k: ramp(t, 0.3, 0.8), o: pulse(t, 0.3, 1.3), c: 'ink', head: true });
    const k = ramp(t, 1.5, 2.1);
    s.link('aim', [100, 100], [66, 66], { k: 1, o: pulse(t, 1.2, 2.2), c: 'accent', dash: '1 8' });
    s.icon('arrow', 'hunter', 100 - 40 * k, 100 - 42 * k, { size: 34, c: 'accent', o: pulse(t, 1.2, 2.3), rot: -90 });
  } },
  villager: { dur: 3.2, poster: 1.9, draw(s, t) {
    people(s);
    const k = tap(s, A, t, 0.9);
    s.ring('r', ...A, { r: 34, k: ramp(t, 0.9, 1.4), o: pulse(t, 0.9, 3) });
    s.icon('w', 'werewolf', 94, 34, { size: 34, c: 'wolf', o: k });
    s.text('q', '?', 120, 34, { size: 30, c: 'accent', o: k });
  } },
  scapegoat: { dur: 3.4, poster: 2.3, draw(s, t) {
    const f = ramp(t, 1.1, 1.5), v = ramp(t, 0.4, 0.9), o = pulse(t, 0.4, 1.5);
    people(s, { camp: 'scapegoat', me: { fall: f } });
    s.link('v1', [66, 68], [98, 104], { k: v, o, c: 'ink', head: true }); s.link('v2', [174, 68], [142, 104], { k: v, o, c: 'ink', head: true });
    const w = ramp(t, 1.6, 1.9);
    s.icon('star', 'star', 120, 78 - 6 * w, { size: 46 * (0.5 + w / 2), c: 'accent', o: w });
  } },
  bellringer: { dur: 3.8, poster: 2.7, draw(s, t) {
    const k = ramp(t, 0.4, 1.2), [ca, cb] = swap(CA, CB, k, 12), g = ramp(t, 1.7, 2);
    people(s, { me: { eyes: t < 1.4 ? 'closed' : 'open' } });
    s.card('ca', ...ca, { glow: g }); s.card('cb', ...cb, { glow: g });
    s.icon('bell', 'bellringer', 120, 34, { size: 36, c: 'accent', rot: pulse(t, 1.3, 2.6) * Math.sin(t * 16) * 18 });
    s.text('n', '2', 168, 134, { size: 40, c: 'accent', o: g });
  } },
  alchemist: { dur: 5, poster: 1.95, draw(s, t) {
    const second = t >= 2.5, u = t % 2.5, res = ramp(u, 1.45, 1.7) * (1 - ramp(u, 2.3, 2.5));
    people(s);
    s.ring('ra', ...A, { r: 34, o: pulse(u, 0.6, 2.4) }); s.ring('rb', ...B, { r: 34, o: pulse(u, 1.2, 2.4) });
    s.link('l', [84, 46], [156, 46], { k: ramp(u, 1.2, 1.5), o: pulse(u, 1.2, 2.4), dash: '1 9' });
    s.icon('fl', 'alchemist', CM[0] + 4, 132, { size: 36, c: second ? 'wolf' : 'village' });
    s.icon('ok', 'check', 120, 78, { size: 30, c: 'village', o: second ? 0 : res });
    s.icon('no', 'close', 120, 78, { size: 28, c: 'wolf', o: second ? res : 0 });
    tap(s, A, u, 0.6); tap(s, B, u, 1.2);
  } },
  rooster: { dur: 3.4, poster: 2, draw(s, t) {
    const d = ramp(t, 0.3, 0.9), flip = ramp(t, 1.1, 1.5) * (1 - ramp(t, 3, 3.3));
    people(s, { a: { eyes: d > 0.5 ? 'open' : 'closed' }, b: { eyes: d > 0.5 ? 'open' : 'closed' } });
    s.icon('sun', 'sun', 120, 34 - 14 * d, { size: 28, c: 'accent', o: d });
    s.card('p0', ...POOL[0]); s.card('p2', ...POOL[2]);
    s.card('p1', ...POOL[1], { face: 'werewolf', c: 'wolf', flip, s: 1 + 0.3 * flip, glow: flip });
    s.icon('ro', 'rooster', CM[0] + 4, 130, { size: 36, c: 'accent' });
  } },
  // 前半段救左邊的人，後半段毒右邊的人
  witch: { dur: 5.6, poster: 1.5, draw(s, t) {
    const bite = pulse(t, 0.2, 1.5), cure = ramp(t, 1.2, 1.6), f = ramp(t, 3.9, 4.3);
    people(s, { a: { fall: 0.45 * ramp(t, 0.4, 0.7) * (1 - cure) }, b: { fall: f } });
    s.icon('wolf', 'werewolf', A[0] + 34, A[1] - 16, { size: 32, c: 'wolf', o: bite });
    s.icon('heal', 'heal', A[0] + 34, A[1] - 12, { size: 34, c: 'village', o: pulse(t, 1.3, 2.6) });
    s.icon('poison', 'poison', B[0] - 34, B[1] - 12, { size: 34, c: 'wolf', o: pulse(t, 3.5, 5.3) });
    s.icon('w', 'witch', CM[0] + 4, 132, { size: 36, c: 'accent' });
    tap(s, A, t, 1.1); tap(s, B, t, 3.4);
  } },
  guard: { dur: 3.8, poster: 2.5, draw(s, t) {
    people(s);
    const k = tap(s, A, t, 0.8), hit = ramp(t, 1.7, 2.2), back = ramp(t, 2.2, 2.9);
    s.icon('shield', 'guard', A[0], A[1] + 6, { size: 46 + 8 * pulse(t, 2.1, 2.6), c: 'accent', o: k * (1 - ramp(t, 3.5, 3.8)) });
    s.icon('wolf', 'werewolf', 130 - 42 * hit + 42 * back, 40, { size: 34, c: 'wolf', o: pulse(t, 1.4, 3.1) });
    s.icon('g', 'guard', CM[0] + 4, 132, { size: 36, c: 'accent' });
  } },
  mayor: { dur: 3.2, poster: 1.9, draw(s, t) {
    people(s);
    s.link('b', [160, 46], [86, 46], { k: ramp(t, 0.4, 0.8), c: 'ink', head: true });
    s.link('m1', [92, 112], [56, 74], { k: ramp(t, 1, 1.4), head: true }); s.link('m2', [106, 98], [72, 62], { k: ramp(t, 1.15, 1.55), head: true });
    s.icon('hat', 'mayor', 120, 92, { size: 34, c: 'accent' });
    s.text('n', '×2', 176, 132, { size: 32, c: 'accent', o: clamp(ramp(t, 1.3, 1.6)) });
  } },
};

const still = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * 建立一個能力動畫。離開畫面會自動停；使用者設定減少動態時只顯示 poster。
 * 預設 discreet：陣營色全部換成同一色，旁人遠看分不出是狼人還是村民。
 * caption 在動畫下方加上角色名稱和一句能力。字和角色一樣是秘密，只能放在「按住才看」裡面。
 * 角色圖鑑這種公開畫面才用 discreet: false。
 */
export function createRoleDemo(roleId, { autoplay = true, discreet = true, caption = true } = {}) {
  const demo = DEMOS[roleId], info = ROLES[roleId];
  if (!demo) throw new Error(`沒有這個角色的動畫：${roleId}`);
  const wrap = document.createElement('div');
  wrap.className = 'ev-role';
  const el = document.createElement('div');
  wrap.append(el);
  if (caption) wrap.insertAdjacentHTML('beforeend', `<p aria-hidden="true"><b>${info.name}</b><span>${info.line}</span></p>`);
  el.className = discreet ? 'ev-demo discreet' : 'ev-demo';
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', `${info.name}，${TEAMS[info.team].name}陣營：${info.line}`);
  el.innerHTML = '<svg viewBox="0 0 240 180" aria-hidden="true"></svg>';
  const scene = createScene(el.firstElementChild);
  let raf = 0, last = 0, t = 0;
  const rate = demo.dur / DEMO_SECONDS;
  const seek = (sec) => { t = sec; demo.draw(scene, sec * rate); };
  const frame = (now) => { seek((t + Math.min(0.1, (now - last) / 1000)) % DEMO_SECONDS); last = now; raf = requestAnimationFrame(frame); };
  const pause = () => { cancelAnimationFrame(raf); raf = 0; };
  const play = () => { if (!raf && !still()) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const io = autoplay && globalThis.IntersectionObserver ? new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause())) : null;
  io?.observe(el);
  seek(demo.poster / rate);
  return { el: wrap, play, pause, seek, destroy() { pause(); io?.disconnect(); wrap.remove(); } };
}
