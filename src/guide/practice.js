// 互動教學。只看圖和手也能玩完，每一步另外配一句短文字。只教兩個手勢：點一下選人，按住才看。
// 看自己的牌 → 夜晚選人 → 按住看他的牌 → 看見牌被偷換 → 投票。
// 教的只有一件事：狼人「現在」是誰，跟著牌走，不是跟著人走。
import { createScene, ramp, arc, mix } from './scene.js';
import { createPicker } from './picker.js';
import { createPeek } from './peek.js';
import { createCoach } from './coach.js';
import { icon } from './icons.js';
import { ROLES } from '../shared/roles.js';

const memory = () => ({ getItem: () => null, setItem() {} });

export function startPractice({ mount, onDone = () => {} }) {
  const root = document.createElement('div');
  root.className = 'ev-practice';
  root.innerHTML = `<svg class="stage" aria-hidden="true"></svg><div class="ev-dots" aria-hidden="true">${'<i></i>'.repeat(4)}</div>
    <button type="button" class="ev-btn ev-close" aria-label="跳過教學">${icon('close')}</button><div class="ev-layer"></div><div class="ev-dock"><p class="ev-say" role="status"></p></div>`;
  mount.append(root);
  const svg = root.querySelector('svg.stage'), dots = [...root.querySelectorAll('.ev-dots i')];
  const layer = root.querySelector('.ev-layer'), dock = root.querySelector('.ev-dock'), live = root.querySelector('.ev-say');
  const s = createScene(svg);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dead = false, raf = 0, W = 0, H = 0, u = 1;

  // 畫面狀態。wolf 是「現在拿著狼牌的人」
  const st = { mode: 'card', mine: 0, met: 0, day: 0, seen: null, wolf: null, xray: 0, swap: 0, fallen: null, fall: 0, show: 0, win: 0, lift: 0 };
  const seat = { a: () => [W * 0.5 - spread(), H * 0.36], b: () => [W * 0.5 + spread(), H * 0.36], me: () => [W * 0.5, H * 0.72] };
  const spread = () => Math.min(W * 0.27, 190);
  const cardAt = (id) => { const [x, y] = seat[id](); return [x, y + 58 * u]; };

  const anchorOf = (id) => {
    if (id === 'card') return { x: W / 2, y: H * 0.46, r: 100 * u };
    if (id === 'seen') { const [x, y] = cardAt(st.seen); return { x, y, r: 44 * u }; }
    const [x, y] = seat[id]();
    return { x, y: y - 2 * u, r: 58 * u };
  };
  let coach = null;
  const picker = createPicker({ layer, anchorOf, onCommit: (ids) => resolvePick?.(ids[0]), onChange: () => coach?.nudge() });
  coach = createCoach({ layer, anchorOf, storage: memory(), idleMs: 3500 });
  let onHold = null;
  const peek = createPeek({ layer, anchorOf, onOpen: () => onHold?.(true), onClose: (ms) => onHold?.(false, ms) });
  let resolvePick = null;

  function draw(now) {
    raf = requestAnimationFrame(draw);
    W = root.clientWidth; H = root.clientHeight; u = Math.min(1.7, Math.max(0.85, Math.min(W / 390, H / 620) * 1.15));
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const bob = reduce ? 0 : Math.sin(now / 700) * 2;
    s.icon('moon', 'calm', W * 0.5, mix(Math.max(56, H * 0.14), -60, st.day), { size: 58 * u, c: 'accent' });
    s.icon('sun', 'sun', W * 0.5, mix(H + 60, Math.max(56, H * 0.14), st.day), { size: 66 * u, c: 'accent', o: st.day });
    for (const id of ['a', 'b']) {
      const [x, y] = seat[id]();
      const isWolf = st.wolf === id, showWolf = isWolf && st.show > 0.5;
      s.person(id, x, y + bob * (id === 'a' ? 1 : -1), { s: 1.55 * u, o: st.met, c: showWolf ? 'wolf' : 'person', fall: st.fallen === id ? st.fall : 0, eyes: st.day > 0.5 ? 'open' : 'closed' });
    }
    // 牌跟著 swap 走；seen 是玩家查過的人，他原本拿狼牌
    const first = st.seen || 'a', second = first === 'a' ? 'b' : 'a';
    const p = arc(cardAt(first), cardAt(second), st.swap, 40 * u), q = arc(cardAt(second), cardAt(first), st.swap, 40 * u);
    // 翻開時往上浮並放大，手指才不會擋住圖案
    s.card('c1', p[0], p[1] - st.lift * 78 * u, { face: 'werewolf', c: 'wolf', flip: Math.max(st.xray, st.show), s: (1.35 + st.lift * 1.1) * u, o: st.met, glow: st.swap > 0 && st.swap < 1 ? 1 : 0 });
    s.card('c2', ...q, { face: 'villager', c: 'village', flip: st.show, s: 1.35 * u, o: st.met });
    const [mx, my] = seat.me();
    s.person('me', mx, my, { s: 1.9 * u, c: 'village', o: st.met * (1 - st.win) });
    const k = st.met;
    s.card('mine', mix(W / 2, mx + 62 * u, k), mix(H * 0.46 - st.mine * 64 * u, my + 16 * u, k), { face: 'seer', flip: st.mine, s: mix(4.6, 1.45, k) * u, o: 1 - st.win });
    s.icon('star', 'star', W / 2, H * 0.4, { size: 100 * u * (0.4 + 0.6 * st.win), c: 'accent', o: st.win });
  }

  const alive = () => { if (dead) throw STOP; };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)).then(alive);
  const to = (key, target, ms = 500) => new Promise((done) => {
    const from = st[key], t0 = performance.now(), d = reduce ? 1 : ms;
    const step = () => {
      if (dead) return done();
      const k = Math.min(1, (performance.now() - t0) / d);
      st[key] = mix(from, target, ramp(k, 0, 1));
      if (k < 1) requestAnimationFrame(step); else done();
    };
    step();
  }).then(alive);
  const say = (t) => { live.textContent = t; };
  const at = (n) => dots.forEach((d, i) => d.classList.toggle('on', i <= n));
  const pick = async (key, hintAt, live = false) => {
    const got = new Promise((r) => { resolvePick = r; });
    picker.show({ targets: ['a', 'b'], live, labelOf: (id) => (id === 'a' ? '左邊的人' : '右邊的人') });
    coach.hint(key, hintAt);
    const id = await got;
    alive();
    picker.hide(); coach.done(key);
    return id;
  };
  /** 按住 target 時把 st[key] 翻開。要真的看到（0.5 秒）才算學會，太快放開就再示範一次 */
  const holdToSee = (key, target, label, seen) => new Promise((r) => {
    let want = 0;
    const flip = () => {
      if (dead) return;
      st[key] += Math.sign(want - st[key]) * Math.min(Math.abs(want - st[key]), reduce ? 1 : 0.07);
      if (key === 'xray') st.lift = st.xray;
      if (st[key] !== want) requestAnimationFrame(flip);
    };
    onHold = (down, ms) => {
      want = down ? 1 : 0; requestAnimationFrame(flip);
      if (down) { coach.clear(); say(seen); }
      else if (ms > 500) { peek.hide(); onHold = null; setTimeout(r, 350); } else coach.hint(`hold-${key}`, target, 'hold');
    };
    peek.show(target, label);
    coach.hint(`hold-${key}`, target, 'hold');
  }).then(alive);
  const press = (name, label, cls = '') => new Promise((r) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = `ev-btn primary ${cls}`; b.innerHTML = `${icon(name)}<small>${label}</small>`;
    dock.append(b);
    coach.hint(name, b);
    b.addEventListener('click', () => { coach.clear(); b.remove(); r(); }, { once: true });
  }).then(alive);

  async function run() {
    at(0); say('按住牌，看你是誰');
    await holdToSee('mine', 'card', '按住看你的牌', `你是${ROLES.seer.name}：${ROLES.seer.line}`);
    await to('met', 1, 700);

    at(1); say('夜晚到了，點一個人');
    st.seen = st.wolf = await pick('pick', ['a', 'b']);
    say('按住，看他是誰');
    await holdToSee('xray', 'seen', '按住看他的牌', '他是狼人');

    at(2); await to('xray', 1, 350); await wait(300);
    say('牌被換了，狼人變成別人');
    await swapCards(); await wait(600); await to('xray', 0, 350);

    at(3); root.classList.add('day'); await to('day', 1, 900);
    for (let first = true; ; first = false) {
      say('天亮投票，點出狼人');
      const id = await pick('vote', first ? ['a', 'b'] : st.wolf, true);
      st.fallen = id; await to('fall', 1, 450); await to('show', 1, 450); await wait(700);
      if (id === st.wolf) break;
      say('不是他，再看一次換牌'); await wait(700);
      st.fallen = null; st.fall = 0; await to('show', 0, 300);
      st.wolf = st.seen; st.swap = 0; await to('xray', 1, 300); await wait(400);
      await swapCards(); await wait(400); await to('xray', 0, 300);
    }
    say('抓到狼人，你贏了'); await to('win', 1, 500);
    await press('play', '開始玩');
    close(true);
  }
  async function swapCards() {
    await to('swap', 1, 1300);
    st.wolf = st.seen === 'a' ? 'b' : 'a';
  }
  function close(finished) {
    if (dead) return;
    dead = true; cancelAnimationFrame(raf); picker.destroy(); peek.destroy(); coach.destroy(); root.remove();
    onDone({ finished });
  }
  root.querySelector('.ev-close').addEventListener('click', () => close(false));
  raf = requestAnimationFrame((n) => { draw(n); run().catch((e) => { if (e !== STOP) throw e; }); });
  return { close: () => close(false) };
}
const STOP = Symbol('stop');
