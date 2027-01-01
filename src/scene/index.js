// 3D 村莊。只負責畫面與鏡頭，不知道規則。
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { theme as defaultTheme } from './theme.js';
import { clayMaterial, inkMaterial, shared } from './material.js';
import { buildVillage, groundHeight, pathX } from './village.js';
import { createSky, createClouds, createFire, createSmoke, createMotes } from './sky.js';
import { createVillager } from './villager.js';
import { createBurst } from './death.js';
import { createFx } from './fx.js';
import { KILL } from '../shared/reveal.js';
import { createModels } from './models.js';
import { ball, turn, paint, merge } from './shapes.js';

const { damp, clamp, lerp, smoothstep } = THREE.MathUtils;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const COLORS = ['top', 'horizon', 'fog', 'sun', 'sky', 'ground', 'moon'];

export function createScene({ canvas, theme = defaultTheme, quality = 'auto', loop = true } = {}) {
  const coarse = matchMedia('(pointer: coarse)').matches;
  const lite = quality === 'low' || (quality === 'auto' && coarse);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = theme.post.exposure;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#000', 10, 60);
  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 160);
  const mat = clayMaterial(theme);
  const ink = theme.material.outline > 0 ? inkMaterial(theme) : null;
  const models = createModels(theme, { base: theme.models, material: (o) => clayMaterial(theme, o), ink: ink && ((k) => inkMaterial(theme, k)) });
  const { group: village, smoke } = buildVillage(theme, mat, { lite, ink });
  scene.add(village);
  models.warm(5);
  const sky = createSky();
  const clouds = createClouds(mat);
  const fire = createFire(theme);
  const puffs = createSmoke(smoke);
  const burst = createBurst();
  const fx = createFx();
  const motes = createMotes(theme, lite ? 60 : 150);
  scene.add(sky.mesh, clouds, fire.group, puffs.mesh, motes.mesh, burst.mesh, fx.group);

  const hemi = new THREE.HemisphereLight('#fff', '#888', 1);
  const sun = new THREE.DirectionalLight('#fff', 2);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(lite ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 70 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.05;
  scene.add(hemi, sun, sun.target);

  // 三顆月石：平常藏在地下，夜晚浮起來
  const stoneMat = clayMaterial(theme);
  const stoneGeo = merge([
    paint(ball(0.33, { detail: 3, lump: 0.05, sy: 1.12 }), '#cfe0ff', { top: '#ffffff', dark: 0.8, glow: 0.12 }),
    paint(turn([[0.2, 0], [0.42, 0.03], [0.4, 0.1], [0.2, 0.13]], { seg: 20, rings: 8 }).translate(0, -0.56, 0), theme.colors.stone[0], { grain: 3 }),
  ]);
  const crescent = paint(ball(0.13, { detail: 2 }).scale(1, 1, 0.3).translate(0, 0.02, 0.33), '#fff1b8', { glow: 1 });
  const stones = [0, 1, 2].map((i) => {
    const g = new THREE.Group();
    const m = new THREE.Mesh(stoneGeo, stoneMat);
    m.castShadow = true;
    g.add(m, new THREE.Mesh(crescent, stoneMat));
    if (ink) g.add(new THREE.Mesh(stoneGeo, ink));
    g.visible = false;
    scene.add(g);
    return { g, up: 0, i };
  });

  let composer = null;
  let bloom = null;
  if (!lite && theme.post.bloom > 0) {
    const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 });
    composer = new EffectComposer(renderer, rt);
    bloom = new UnrealBloomPass(new THREE.Vector2(2, 2), theme.post.bloom, theme.post.bloomRadius, theme.post.bloomThreshold);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  }

  // ── 狀態 ─────────────────────────────────────────
  const people = new Map(); // id → { v, seat, pos, angle }
  let order = [];
  let meId = null;
  let shot = 'home'; // home | ring
  let w = 1;
  let h = 1;
  let pr = 1;
  let maxPr = Math.min(devicePixelRatio || 1, lite ? 1.5 : 2);
  const maxPixels = lite ? 1.1e6 : 3.4e6; // 大螢幕也不會畫超過這麼多點
  let ringR = [3, 3.6];
  let ringCam = { pos: V(0, 7, 12), look: V(0, 0.6, 0) };
  let inset = { top: 0.13, bottom: 0.24 };
  let stonesOn = false;
  const drag = { yaw: 0, pitch: 0, on: false };
  const cam = { pos: V(0, 3, 30), look: V(0, 3, 0) };
  let flight = null;
  let ready = false;
  const env = {};
  const toEnv = (p) => {
    const o = { ...p, sunDir: V(...p.sunDir).normalize() };
    for (const k of COLORS) o[k] = new THREE.Color(p[k]);
    return o;
  };
  let target = toEnv(theme.phases.dusk);
  Object.assign(env, toEnv(theme.phases.dusk));

  // ── 座位 ─────────────────────────────────────────
  function seats() {
    const n = Math.max(order.length, 1);
    const aspect = w / h;
    const grow = 1 + Math.max(0, n - 6) * 0.055;
    ringR = aspect < 0.8 ? [2.15 * grow, 3.35 * grow] : [3.9 * grow, 2.9 * grow];
    const start = Math.max(0, order.indexOf(meId));
    // 沿橢圓等距離坐，自己永遠最靠近鏡頭
    const steps = 240;
    const acc = [0];
    const at = (k) => { const a = (k / steps) * Math.PI * 2; return [Math.sin(a) * ringR[0], Math.cos(a) * ringR[1]]; };
    for (let i = 1; i <= steps; i++) { const [a, b] = at(i - 1); const [c, d] = at(i); acc.push(acc[i - 1] + Math.hypot(c - a, d - b)); }
    order.forEach((id, i) => {
      const k = (i - start + n) % n;
      const s = (k / n) * acc[steps];
      const j = acc.findIndex((x) => x >= s);
      const [x, z] = at(j);
      const p = people.get(id);
      p.seat.set(x, 0, z);
    });
    places();
    fit();
  }

  /** 每個人該站在哪裡：去找人的站到對方身邊，其他人站在自己的位置 */
  const SLOTS = [1.35, -1.35, 0.62, -0.62, 0]; // 以朝外的方向為 0，左右各兩個、背後一個
  function places() {
    const done = new Map();
    const used = new Map();
    const place = (id, trail) => {
      if (done.has(id)) return done.get(id);
      const p = people.get(id);
      const host = p.visit && p.visit !== id && people.has(p.visit) ? p.visit : null;
      if (!host) { done.set(id, p.seat); return p.seat; }
      // 互相去找對方時，先問到的那位留在原地
      if (trail.includes(host)) done.set(host, people.get(host).seat);
      const at = place(host, [...trail, id]);
      if (done.has(id)) return done.get(id);
      const out = Math.atan2(at.x, at.z);
      const side = Math.sin(Math.atan2(p.seat.x, p.seat.z) - out) >= 0 ? 1 : -1;
      const taken = used.get(host) ?? [];
      used.set(host, taken);
      const free = SLOTS.map((a) => a * side).find((a) => !taken.includes(a));
      const far = free === undefined ? 1.9 : 1.05; // 五個位置都滿了就站第二排
      const a = free ?? SLOTS[taken.length % SLOTS.length];
      taken.push(a);
      const spot = V(at.x + Math.sin(out + a) * far, 0, at.z + Math.cos(out + a) * far);
      done.set(id, spot);
      return spot;
    };
    for (const id of order) people.get(id).goTo = place(id, []);
  }

  /** 找出能把所有人放進安全範圍的最近鏡頭 */
  const probe = new THREE.PerspectiveCamera();
  function fit() {
    const portrait = w / h < 0.8;
    camera.fov = portrait ? 44 : 36;
    probe.fov = camera.fov;
    probe.aspect = w / h;
    probe.near = 0.1;
    probe.far = 200;
    probe.updateProjectionMatrix();
    const pitch = portrait ? 0.55 : 0.47;
    const pts = [];
    for (const id of order) for (const s of new Set([people.get(id).seat, people.get(id).goTo])) { for (const dx of [-0.6, 0.6]) pts.push(V(s.x + dx, 0, s.z), V(s.x + dx, 2.3, s.z)); }
    pts.push(V(-1, 0, 0), V(1, 1.4, 0)); // 營火也要看得到，只有一個人時鏡頭才不會貼太近
    const top = 1 - inset.top * 2;
    const bot = -1 + inset.bottom * 2;
    const v = V();
    // 從所有人都在鏡頭前面的距離開始找
    for (let d = Math.max(10, 3 + Math.max(...pts.map((p) => p.z)) / Math.cos(pitch)); d < 40; d += 0.25) {
      let ty = 0.6;
      for (let k = 0; k < 8; k++) {
        probe.position.set(0, ty + Math.sin(pitch) * d, Math.cos(pitch) * d);
        probe.lookAt(0, ty, 0);
        probe.updateMatrixWorld();
        let lo = 9; let hi = -9; let side = 0;
        for (const p of pts) { v.copy(p).project(probe); lo = Math.min(lo, v.y); hi = Math.max(hi, v.y); side = Math.max(side, Math.abs(v.x)); }
        const off = (lo + hi) / 2 - (top + bot) / 2;
        if (k === 7 && Math.abs(off) < 0.04 && side < 1 - (inset.side ?? 0.05) && hi - lo <= top - bot) {
          ringCam = { pos: probe.position.clone(), look: V(0, ty, 0) };
          return;
        }
        ty += off * d * Math.tan((camera.fov * Math.PI) / 360);
      }
    }
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    const nw = Math.max(1, Math.round(r.width || innerWidth));
    const nh = Math.max(1, Math.round(r.height || innerHeight));
    if (nw === w && nh === h && ready) return;
    ready = true;
    w = nw; h = nh;
    pr = Math.min(maxPr, Math.sqrt(maxPixels / (w * h)));
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    composer?.setPixelRatio(pr);
    composer?.setSize(w, h);
    camera.aspect = w / h;
    seats();
  }

  // ── 鏡頭 ─────────────────────────────────────────
  function goal(out) {
    if (shot === 'home') {
      const t = performance.now() / 1000;
      const portrait = w / h < 0.8;
      out.pos.set(pathX(25) + Math.sin(t * 0.13) * 0.8, 2.1 + Math.sin(t * 0.21) * 0.15, portrait ? 28.5 : 25.5);
      out.look.set(pathX(15) * 0.6, portrait ? 3.9 : 4.1, 8);
    } else {
      const o = V().copy(ringCam.pos).sub(ringCam.look);
      const s = new THREE.Spherical().setFromVector3(o);
      s.theta += drag.yaw;
      s.phi = clamp(s.phi - drag.pitch, 0.35, 1.45);
      out.pos.copy(o.setFromSpherical(s)).add(ringCam.look);
      out.look.copy(ringCam.look);
    }
  }

  function setShot(next, { cut = false } = {}) {
    if (next === shot) return;
    const from = shot;
    shot = next;
    drag.yaw = drag.pitch = 0;
    if (from === 'home' && next === 'ring' && !cut) {
      // 穿過拱門、沿小路走進廣場
      const g = { pos: V(), look: V() };
      goal(g);
      flight = {
        t: 0, dur: 3.6,
        pos: new THREE.CatmullRomCurve3([cam.pos.clone(), V(pathX(20), 2.0, 20), V(pathX(14.5), 1.9, 14.5), V(pathX(10) * 0.4, Math.max(2.6, g.pos.y * 0.6), 11), g.pos], false, 'centripetal'),
        a: cam.look.clone(), b: g.look,
      };
    } else flight = null;
  }

  /** 抬頭看一眼天空再回來，用在入夜與天亮。所有人的長度相同 */
  function glance() {
    if (shot !== 'ring') return;
    const g = { pos: V(), look: V() };
    goal(g);
    const up = V(0, 2.4, 5.5);
    const far = up.clone().addScaledVector(sky.u.moonDir.value, 20).setY(up.y + 20 * sky.u.moonDir.value.y - 2.2);
    flight = { t: 0, dur: 3.4, glance: true, a: cam.look.clone(), b: g.look, up, far, from: cam.pos.clone(), to: g.pos };
  }

  /** 過場的運鏡：從偏離的位置滑回圓圈。yaw 轉多少、near 多近、up 多高、roll 傾斜 */
  const SWEEPS = {
    deal: { yaw: 2.4, near: 1.25, up: -0.25, roll: 0, dur: 2.6 },
    vote: { yaw: 0, near: 0.42, up: 0.25, roll: 0.16, dur: 1.3 },
    result: { yaw: -1.1, near: 0.62, up: 0.42, roll: -0.08, dur: 2 },
    win: { yaw: 0.9, near: 0.6, up: 0.3, roll: 0.05, dur: 2.2 },
  };
  function cine(name) {
    if (shot !== 'ring' || flight?.pos) return; // 從首頁走進村子本身就是開場
    if (name === 'night' || name === 'dawn') glance();
    else if (SWEEPS[name]) flight = { t: 0, sweep: SWEEPS[name], dur: SWEEPS[name].dur, open: name === 'result' || name === 'win' };
  }
  /** 跳過過場，鏡頭直接滑回圓圈 */
  function endCine() { showAll(); if (!flight?.pos) flight = null; }

  const showAll = () => { for (const p of people.values()) p.v.root.visible = true; };
  /** 擊殺的鏡頭：貼近那個人，命中時震動，倒地時跟著往下。找一個不會被別人或營火擋住的角度 */
  function kill(id, kind, { camera: follow = true } = {}) {
    const p = people.get(id);
    if (!p) return;
    showAll();
    p.v.kill(kind);
    const at = p.v.root.position;
    const inward = Math.atan2(-at.x, -at.z);
    const portrait = w / h < 0.8;
    const dist = portrait ? 5 : h < 500 ? 4.7 : 3.9;
    burst.start(at, V(Math.sin(inward), 0, Math.cos(inward)).multiplyScalar(kind === 'vote' ? 0.3 : -0.6), kind);
    if (!follow || shot !== 'ring') return;
    let best = -Infinity;
    let pos = null;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const c = V(at.x + Math.sin(a) * dist, 1.75, at.z + Math.cos(a) * dist);
      const front = Math.cos(a - inward); // 1 是正面
      let score = front * 1.6 - Math.max(0, Math.hypot(c.x, c.z) - 6.2) * 1.4;
      for (const [oid, o] of people) {
        if (oid === id) continue;
        score -= Math.max(0, 1.15 - toSegment(o.goTo, at, c)) * 3;
      }
      score -= Math.max(0, 1.5 - toSegment({ x: 0, z: 0 }, at, c)) * 3 + Math.max(0, 2.6 - Math.hypot(c.x, c.z)) * 3; // 離營火遠一點
      if (score > best) { best = score; pos = c; }
    }
    flight = { t: 0, kill: true, dur: KILL.end, at: at.clone(), mid: at.clone(), v: p.v, from: pos, side: (order.indexOf(id) % 2 ? 1 : -1) };
  }
  /** 地面上一點到線段的距離 */
  function toSegment(p, a, b) {
    const dx = b.x - a.x; const dz = b.z - a.z;
    const k = clamp(((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz), 0, 1);
    return Math.hypot(p.x - a.x - dx * k, p.z - a.z - dz * k);
  }

  const want = { pos: V(), look: V() };
  let roll = 0;
  function moveCamera(dt) {
    roll = 0;
    if (!drag.on && shot === 'ring') { drag.yaw = damp(drag.yaw, 0, 1.6, dt); drag.pitch = damp(drag.pitch, 0, 1.6, dt); }
    if (flight?.kill) {
      const f = flight;
      f.t += dt;
      f.v.center(tmp);
      for (const a of ['x', 'z']) f.mid[a] = damp(f.mid[a], tmp[a], f.t < KILL.hit ? 14 : 5, dt);
      if (f.t < KILL.hit) burst.mesh.position.copy(f.v.root.position);
      const o = f.from.clone().sub(f.at);
      // 慢慢逼近、命中時猛然推近、倒地後壓低
      const punch = smoothstep(f.t, KILL.hit - 0.06, KILL.hit + 0.05) * (1 - smoothstep(f.t, KILL.hit + 0.15, KILL.hit + 0.7));
      const low = smoothstep(f.t, KILL.knee - 0.2, KILL.ground + 0.1);
      o.multiplyScalar(1.08 - 0.1 * smoothstep(f.t, 0, KILL.hit) - punch * 0.24 + low * 0.04);
      o.applyAxisAngle(V(0, 1, 0), f.side * (0.22 - f.t * 0.12));
      cam.pos.copy(f.mid).add(o);
      cam.pos.y = 1.75 - low * 0.35;
      cam.look.copy(f.mid).setY(1.25 - low * 0.75);
      const jolt = Math.exp(-Math.max(0, f.t - KILL.hit) * 7) * (f.t > KILL.hit) * 0.16 + Math.exp(-Math.max(0, f.t - KILL.ground) * 9) * (f.t > KILL.ground) * 0.09;
      cam.pos.x += Math.sin(f.t * 83) * jolt;
      cam.pos.y += Math.sin(f.t * 71) * jolt;
      roll = f.side * (0.03 + punch * 0.13);
      // 擋在鏡頭前的人先藏起來
      for (const o of people.values()) if (o.v !== f.v) o.v.root.visible = f.t >= f.dur || toSegment(o.v.root.position, f.mid, cam.pos) > 0.95;
      if (f.t >= f.dur) flight = null;
    } else if (flight?.glance) {
      const f = flight;
      f.t += dt / f.dur;
      const k = smoothstep(f.t, 0, 0.34) * (1 - smoothstep(f.t, 0.62, 1));
      const first = f.t < 0.5;
      cam.pos.lerpVectors(first ? f.from : f.to, f.up, k);
      cam.look.lerpVectors(first ? f.a : f.b, f.far, k);
      if (f.t >= 1) flight = null;
    } else if (flight?.sweep) {
      const f = flight;
      f.t += dt / f.dur;
      const k = (1 - Math.min(1, f.t)) ** 3;
      goal(cam);
      const o = new THREE.Spherical().setFromVector3(cam.pos.sub(cam.look));
      o.theta += f.sweep.yaw * k;
      o.phi = clamp(o.phi + f.sweep.up * k, 0.35, 1.42);
      o.radius *= 1 + (f.sweep.near - 1) * k;
      cam.pos.setFromSpherical(o).add(cam.look);
      roll = f.sweep.roll * k;
      if (f.t >= 1) flight = null;
    } else if (flight) {
      flight.t += dt / flight.dur;
      const t = smoothstep(Math.min(flight.t, 1), 0, 1);
      flight.pos.getPoint(t, cam.pos);
      cam.pos.y += Math.abs(Math.sin(flight.t * 15)) * 0.05 * (1 - t);
      cam.look.lerpVectors(flight.a, flight.b, smoothstep(flight.t, 0.35, 1));
      if (flight.t >= 1) flight = null;
    } else {
      goal(want);
      const k = 2.6;
      for (const a of ['x', 'y', 'z']) { cam.pos[a] = damp(cam.pos[a], want.pos[a], drag.on ? 14 : k, dt); cam.look[a] = damp(cam.look[a], want.look[a], k * 1.2, dt); }
    }
    camera.position.copy(cam.pos);
    camera.lookAt(cam.look);
    if (roll) camera.rotateZ(roll);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  // ── 走路 ─────────────────────────────────────────
  const blocks = village.children.filter((m) => m.isMesh && m.position.lengthSq() > 60 && m.geometry.boundingSphere.radius > 2.6 && m.geometry.boundingSphere.radius < 9).map((m) => [m.position.x, m.position.z, 2.7]);
  blocks.push([0, 0, 1.7], [7.6, 7.9, 1.2]);
  function stepPeople(t, dt) {
    for (const [id, p] of people) {
      const pos = p.v.root.position;
      const to = p.goTo;
      const dx = to.x - pos.x;
      const dz = to.z - pos.z;
      const d = Math.hypot(dx, dz);
      let moving = 0;
      if (d > 0.06 && !p.v.fallen) {
        const sp = Math.min(3.4 * dt, d);
        pos.x += (dx / d) * sp;
        pos.z += (dz / d) * sp;
        moving = Math.min(1, d * 2);
        for (const [bx, bz, br] of blocks) {
          const q = Math.hypot(pos.x - bx, pos.z - bz);
          if (q < br) { pos.x = bx + ((pos.x - bx) / q) * br + (dz / d) * sp * 0.6; pos.z = bz + ((pos.z - bz) / q) * br - (dx / d) * sp * 0.6; }
        }
      }
      pos.y = groundHeight(pos.x, pos.z);
      const host = p.visit && people.get(p.visit)?.v.root.position;
      const face = moving > 0.2 ? Math.atan2(dx, dz) : host ? Math.atan2(host.x - pos.x, host.z - pos.z) : Math.atan2(-pos.x, -pos.z);
      const da = Math.atan2(Math.sin(face - p.v.root.rotation.y), Math.cos(face - p.v.root.rotation.y));
      if (!p.v.fallen) p.v.root.rotation.y += da * Math.min(1, dt * 7);
      p.v.state.walk = damp(p.v.state.walk, moving, 8, dt);
      p.v.update(t, dt);
    }
  }

  // ── 每格 ─────────────────────────────────────────
  let last = performance.now();
  let raf = 0;
  let slow = 1;
  let cutAt = 0;
  let tickNo = 0;
  let calm = false;
  let touchedAt = 0;
  /** 每格間隔（秒）。手機平時 30 格，轉視角與移動時 60 格，面板蓋住時更省 */
  const gap = (now) => {
    if (calm) return 1 / 12;
    if (!lite) return 1 / 60;
    return drag.on || flight || now - touchedAt < 600 ? 1 / 60 : 1 / 30;
  };
  function pump(now) {
    raf = requestAnimationFrame(pump);
    if (now - last < gap(now) * 1000 - 4) return;
    frame(now);
  }
  const listeners = new Set();
  function frame(now = performance.now(), forced, draw = true) {
    const raw = (now - last) / 1000;
    // 照真實時間走，畫面更新慢的裝置鏡頭也會準時到位
    const dt = forced ?? clamp(raw, 0.001, 1);
    last = now;
    const t = (frame.t = (frame.t ?? 0) + dt);
    resize();
    // 畫不完就先降解析度，再關影子，讓舊手機也順、也不燙
    if (forced === undefined && raw < 0.5) {
      slow = lerp(slow, raw / gap(now), 0.04);
      if (slow > 1.5 && t - cutAt > 2.5) {
        cutAt = t;
        slow = 1;
        if (pr > 0.85) { maxPr = Math.max(0.8, pr * 0.82); ready = false; resize(); } else renderer.shadowMap.enabled = false;
      }
    }
    // 手機的影子隔三格更新一次就夠
    renderer.shadowMap.autoUpdate = !lite;
    if (lite) renderer.shadowMap.needsUpdate = tickNo++ % 3 === 0 || forced !== undefined;

    const k = 1 - Math.exp(-dt * 1.7);
    for (const key in target) {
      if (COLORS.includes(key)) env[key].lerp(target[key], k);
      else if (key === 'sunDir') env.sunDir.lerp(target.sunDir, k).normalize();
      else env[key] += (target[key] - env[key]) * k;
    }
    sky.u.top.value.copy(env.top); sky.u.horizon.value.copy(env.horizon); sky.u.moonColor.value.copy(env.moon);
    sky.u.stars.value = env.stars; sky.u.eclipse.value = env.eclipse; sky.u.day.value = 1 - env.stars; sky.u.uTime.value = t;
    sky.mesh.position.copy(camera.position);
    scene.fog.color.copy(env.fog); scene.fog.near = env.fogNear + (shot === 'home' ? 12 : 0); scene.fog.far = env.fogFar + (shot === 'home' ? 14 : 0);
    hemi.color.copy(env.sky); hemi.groundColor.copy(env.ground); hemi.intensity = env.ambient;
    sun.color.copy(env.sun); sun.intensity = env.sunPower;
    const c = shot === 'home' ? V(0, 0, 12) : V();
    sun.target.position.copy(c);
    sun.position.copy(env.sunDir).multiplyScalar(34).add(c);
    shared.uTime.value = t; shared.uGlow.value = env.glow; shared.uFlat.value = 0.72 + 0.28 * (1 - env.stars); shared.uRimColor.value.copy(env.sky).lerp(env.sun, 0.45);
    puffs.u.uTime.value = t; puffs.u.c.value.copy(env.horizon).lerp(env.sky, 0.4); puffs.u.px.value = (h * pr) / 900;
    motes.u.uTime.value = t; motes.u.px.value = (h * pr) / 900; motes.u.k.value = 0.25 + 0.75 * env.stars;
    burst.update(dt, (h * pr) / 900);
    fx.update(dt, (h * pr) / 900);
    fire.update(t, env, (h * pr) / 900, composer ? 0.45 : 1);
    clouds.rotation.y = t * 0.006;

    for (const s of stones) {
      s.up = damp(s.up, stonesOn ? 1 : 0, 3.2, dt);
      s.g.visible = s.up > 0.02 && !flight?.kill; // 演出時不要擋住鏡頭
      s.g.position.set((s.i - 1) * 1.02, -0.8 + s.up * 2.62 + Math.sin(t * 1.6 + s.i * 1.3) * 0.05 * s.up, 0.6);
      s.g.rotation.y = Math.sin(t * 0.8 + s.i) * 0.22;
    }
    stepPeople(t, dt);
    moveCamera(dt);
    if (draw) { if (composer) composer.render(); else renderer.render(scene, camera); }
    for (const fn of listeners) fn(t);
  }

  // ── 螢幕座標與點擊 ───────────────────────────────
  const tmp = V();
  const tmp2 = V();
  function project(p, radius) {
    tmp.copy(p).applyMatrix4(camera.matrixWorldInverse);
    if (tmp.z > -0.3) return null;
    const scale = h / (2 * Math.tan((camera.fov * Math.PI) / 360) * -tmp.z);
    tmp.applyMatrix4(camera.projectionMatrix);
    const x = (tmp.x * 0.5 + 0.5) * w;
    const y = (-tmp.y * 0.5 + 0.5) * h;
    if (x < -20 || x > w + 20 || y < -20 || y > h + 20) return null;
    return { x, y, r: radius * scale };
  }
  const idOf = (target) => (target.startsWith('p:') ? target.slice(2) : target);
  function anchorOf(target) {
    if (!target || shot === 'home') return null;
    if (target === 'peace') return project(tmp2.set(0, 1.0, 0), 0.75);
    if (target.startsWith('c:')) {
      const s = stones[+target.slice(2)];
      return s && s.up > 0.4 ? project(s.g.position, 0.5) : null;
    }
    const p = people.get(idOf(target));
    return p ? project(tmp2.copy(p.v.root.position).setY(p.v.root.position.y + 1.08), 0.8) : null;
  }
  /** 頭頂，用來放名牌、頭像與視訊泡泡 */
  function headOf(id) {
    if (id.startsWith('c:')) { const a = stones[+id.slice(2)]; return a.up > 0.4 ? project(tmp2.copy(a.g.position).setY(a.g.position.y + 0.42), 0.5) : null; }
    const p = people.get(idOf(id));
    return p && shot !== 'home' ? project(tmp2.copy(p.v.root.position).setY(p.v.root.position.y + (p.v.goal.out ? 0.75 : p.v.height + (p.v.height > 1.98 ? 0.06 : 0))), 0.5) : null;
  }
  function targetAt(x, y) {
    let best = null;
    let bd = 1.35;
    const all = [...order.map((id) => 'p:' + id), ...(stonesOn ? ['c:0', 'c:1', 'c:2'] : []), 'peace'];
    for (const id of all) {
      const a = anchorOf(id);
      if (!a) continue;
      const d = Math.hypot(a.x - x, (a.y - y) * 0.75) / Math.max(a.r, 24);
      if (d < bd) { bd = d; best = id; }
    }
    return best;
  }

  let down = null;
  let onTap = null;
  const local = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const pd = (e) => { touchedAt = performance.now(); down = { x: e.clientX, y: e.clientY, yaw: drag.yaw, pitch: drag.pitch, moved: false, id: e.pointerId }; canvas.setPointerCapture?.(e.pointerId); };
  const pm = (e) => {
    if (!down || e.pointerId !== down.id) return;
    const dx = e.clientX - down.x;
    const dy = e.clientY - down.y;
    if (Math.hypot(dx, dy) > 9) down.moved = drag.on = true;
    if (!down.moved || shot === 'home') return;
    drag.yaw = clamp(down.yaw - dx * 0.0055, -0.9, 0.9);
    drag.pitch = clamp(down.pitch + dy * 0.003, -0.22, 0.5);
  };
  const pu = (e) => {
    if (!down) return;
    const tap = !down.moved && e.type === 'pointerup';
    down = null;
    drag.on = false;
    if (!tap) return;
    const [x, y] = local(e);
    const hit = targetAt(x, y);
    onTap?.(hit, x, y);
  };
  canvas.addEventListener('pointerdown', pd);
  canvas.addEventListener('pointermove', pm);
  canvas.addEventListener('pointerup', pu);
  canvas.addEventListener('pointercancel', pu);

  resize();
  if (loop) raf = requestAnimationFrame(pump);

  return {
    frame, anchorOf, headOf, targetAt, setShot, cine, endCine, kill, renderer,
    get shot() { return shot; },
    /** 鏡頭在飛，名牌先藏起來。揭曉時要看得到名字，所以不算 */
    get flying() { return !!flight && !flight.open; },
    onFrame(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    onTap(fn) { onTap = fn; },
    setInset(v) { if (v.top !== inset.top || v.bottom !== inset.bottom || v.side !== inset.side) { inset = v; fit(); } },
    /** 誰走去誰身邊。patch：{ 玩家: 對象或 null } */
    setVisits(map) {
      let changed = false;
      for (const [id, p] of people) { const to = map[id] ?? null; if ((p.visit ?? null) !== to) { p.visit = to; changed = true; } }
      if (changed) { places(); fit(); }
    },
    setSky(name, instant) {
      target = toEnv(theme.phases[name] ?? theme.phases.dusk);
      if (instant) Object.assign(env, toEnv(theme.phases[name]));
    },
    setStones(v) { stonesOn = v; },
    /** 畫面往左移，讓出右邊的面板。k 是畫面寬度的比例 */
    setShift(k) { if (k) camera.setViewOffset(w, h, w * k, 0, w, h); else camera.clearViewOffset(); },
    /** 個人特效。moment 見 src/shared/effects.js，wait 是幾秒後開始 */
    fx(id, moment, effect, wait) { const p = people.get(idOf(id)); if (p) fx.play(idOf(id), p.v.root.position, moment, effect, wait); },
    /** 有面板蓋住場景時少畫幾格，省電也不發燙 */
    setCalm(v) { calm = v; },
    setPlayers(list, me) {
      const ids = list.map((p) => p.id);
      if (meId === me && ids.join() === order.join()) return;
      meId = me;
      for (const [id, p] of people) if (!ids.includes(id)) { p.v.dispose(); people.delete(id); }
      order = ids;
      const used = new Set([...people.values()].map((p) => p.n));
      for (const id of ids) {
        if (people.has(id)) continue;
        let n = 0;
        while (used.has(n)) n++;
        used.add(n);
        const v = createVillager(theme, () => clayMaterial(theme), n, ink, models);
        const p = { v, n, seat: V(), goTo: V(), fresh: true };
        people.set(id, p);
        scene.add(v.root);
      }
      seats();
      for (const p of people.values()) if (p.fresh) { p.fresh = false; p.v.root.position.copy(p.seat).multiplyScalar(1.12); p.v.root.rotation.y = Math.atan2(-p.seat.x, -p.seat.z); }
    },
    colorOf: (id) => people.get(idOf(id))?.v.color,
    seatNo: (id) => people.get(idOf(id))?.n ?? 0,
    /** patch: { sleep, talk, pop, raise, out } 皆為 0..1 */
    setPerson(id, patch) { const p = people.get(idOf(id)); if (p) Object.assign(p.v.goal, patch); },
    lookAt(id, targetId) {
      const p = people.get(idOf(id));
      if (p) p.v.lookAt(targetId ? people.get(idOf(targetId))?.v.root.position ?? null : null);
    },
    preloadRoles(ids) { return models.preload(ids); },
    setRole(id, roleId, team) { people.get(idOf(id))?.v.setRole(roleId, team); },
    destroy() {
      cancelAnimationFrame(raf);
      for (const [n, f] of [['pointerdown', pd], ['pointermove', pm], ['pointerup', pu], ['pointercancel', pu]]) canvas.removeEventListener(n, f);
      renderer.dispose();
    },
  };
}
