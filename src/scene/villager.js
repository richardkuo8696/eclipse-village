// 還沒揭曉身分的村民：動漫比例、尖角髮束、大眼睛、斗篷。會眨眼、會睡覺、說話時嘴巴會動。
// 每個人只有座位顏色、髮型與配件不同，看不出身分。
import * as THREE from 'three';
import { deathPose, DEAD } from './death.js';
import { KILL } from '../shared/reveal.js';
import { puff, ball, turn, tube, place, paint, merge, deform } from './shapes.js';

const dark = (c, k) => new THREE.Color(c).multiplyScalar(k);
const light = (c, k) => new THREE.Color(c).lerp(new THREE.Color('#fff'), k);
const FLAT = { grain: 4, dark: 1 };
const SKIN = { grain: 6, dark: 1 };
const HAIR = { grain: 5, dark: 0.86 };

// 每個座位的造型：髮型、髮色、瞳色、配件
const LOOKS = [
  ['bob', '#5b2f3c', '#c8452f', 'hood'], ['short', '#e9b949', '#2f7fd0', 'straw'], ['spiky', '#f4f1f7', '#e09a1e', 'headband'],
  ['long', '#3b7a57', '#2f9a5c', 'leaf'], ['long', '#4a3a86', '#8a4fd6', 'wizard'], ['pony', '#d9622b', '#c9651c', 'ribbon'],
  ['short', '#22304f', '#17a09a', 'beret'], ['twin', '#f08bb4', '#d9437f', 'ribbon'], ['long', '#2b2333', '#7c9422', 'flower'],
  ['spiky', '#6fb6ee', '#4c63e0', 'goggles'], ['bob', '#c68a55', '#9a5230', 'cat'], ['spiky', '#8a90a8', '#5f6b8c', 'scarf'],
];

/** 一束尖角頭髮：根部寬、末端收尖 */
const lock = (pts, r, flat = 0.62) => {
  const g = tube(pts, r, 0.004, { seg: 9, rad: 7 });
  // 往頭的表面壓扁，看起來像剪影而不是管子
  return deform(g, (v) => { const k = Math.hypot(v.x, v.z); if (k > 0.43) { const s = 0.43 + (k - 0.43) * flat; v.x *= s / k; v.z *= s / k; } });
};

function hair(kind, color) {
  const out = [];
  const add = (g, o = HAIR) => out.push(paint(g, color, { ...o, top: light(color, 0.1) }));
  add(deform(ball(0.475, { detail: 3 }), (v) => {
    v.y *= 0.98;
    if (v.z > 0.05 && v.y < 0.2) { v.z = 0.05 + (v.z - 0.05) * 0.35; v.x *= 0.98; } // 讓出臉
    if (v.y < -0.12) { v.y = -0.12 + (v.y + 0.12) * 0.7; }
  }).translate(0, 0.05, -0.045));
  // 瀏海
  const bangs = kind === 'spiky'
    ? [[-0.34, 0.02, 0.1], [-0.2, 0.11, 0.115], [-0.03, 0.05, 0.12], [0.15, 0.12, 0.115], [0.32, 0.03, 0.1]]
    : kind === 'bob' ? [[-0.33, 0.06, 0.1], [-0.18, 0.1, 0.12], [0, 0.12, 0.12], [0.18, 0.1, 0.12], [0.33, 0.06, 0.1]]
      : [[-0.35, -0.04, 0.1], [-0.23, 0.07, 0.12], [-0.08, 0.13, 0.115], [0.13, 0.09, 0.125], [0.32, -0.01, 0.11]];
  bangs.forEach(([x, y, r], i) => {
    const z = Math.sqrt(Math.max(0.02, 0.232 - x * x));
    add(lock([[x * 0.45, 0.48, 0.12], [x * 0.9 + 0.02, 0.36, z * 0.86], [x * 1.04, 0.2, z * 0.99], [x + (i % 2 ? 0.05 : -0.03), y, z * 0.985]], r));
  });
  // 鬢角
  for (const s of [-1, 1]) add(lock([[s * 0.36, 0.3, 0.14], [s * 0.445, 0.08, 0.19], [s * 0.43, -0.13, 0.21], [s * 0.36, kind === 'short' || kind === 'spiky' ? -0.2 : -0.36, 0.24]], 0.085));
  if (kind === 'spiky') {
    for (const [a, e, l] of [[-1.3, 0.5, 0.32], [-0.75, 0.95, 0.36], [-0.1, 1.25, 0.4], [0.55, 1.0, 0.36], [1.2, 0.55, 0.33], [2.2, 0.3, 0.32], [3.1, 0.35, 0.36], [-2.2, 0.25, 0.32], [2.7, 0.85, 0.34], [-2.7, 0.8, 0.34]]) {
      const d = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e) * 0.8);
      const p = (k, up = 0) => [d.x * k, d.y * k + 0.05 + up, d.z * k - 0.05];
      out.push(paint(tube([p(0.3), p(0.46), p(0.46 + l * 0.5, 0.05), [d.x * (0.46 + l) + 0.13, d.y * (0.42 + l) + 0.06, d.z * (0.46 + l) - 0.2]], 0.2, 0.004, { seg: 9, rad: 7 }), color, { ...HAIR, top: light(color, 0.12) }));
    }
  }
  if (kind === 'short') for (const a of [-2.4, -1.9, 1.9, 2.4, 3.14]) add(tube([[Math.sin(a) * 0.36, 0.1, Math.cos(a) * 0.36], [Math.sin(a) * 0.47, -0.1, Math.cos(a) * 0.47], [Math.sin(a) * 0.5, -0.34, Math.cos(a) * 0.5]], 0.17, 0.004));
  if (kind === 'bob') for (let i = 0; i < 9; i++) { const a = 1.25 + (i / 8) * 3.78; add(tube([[Math.sin(a) * 0.36, 0.16, Math.cos(a) * 0.36], [Math.sin(a) * 0.51, -0.12, Math.cos(a) * 0.51], [Math.sin(a) * 0.42, -0.44, Math.cos(a) * 0.42]], 0.16, 0.012)); }
  if (kind === 'long') for (let i = 0; i < 9; i++) { const a = 1.5 + (i / 8) * 3.28; const w = i % 2 ? 0.1 : 0; add(tube([[Math.sin(a) * 0.36, 0.16, Math.cos(a) * 0.34], [Math.sin(a) * 0.52, -0.2, Math.cos(a) * 0.5], [Math.sin(a) * 0.5, -0.6, Math.cos(a) * 0.52], [Math.sin(a) * 0.6, -0.92 - w, Math.cos(a) * 0.62]], 0.17, 0.004, { seg: 12, rad: 7 })); }
  if (kind === 'pony') { for (const x of [-0.12, 0, 0.12]) add(tube([[0, 0.38, -0.36], [x, 0.5, -0.64], [x * 2, 0.1, -0.84], [x * 2.6, -0.5, -0.7]], 0.16, 0.004, { seg: 13, rad: 8 })); }
  if (kind === 'twin') for (const s of [-1, 1]) for (const o of [-0.09, 0.09]) add(tube([[s * 0.38, 0.27, -0.12], [s * 0.7, 0.32, -0.12 + o], [s * (0.86 + o), -0.12, -0.08 + o], [s * 0.76, -0.68, o]], 0.15, 0.004, { seg: 13, rad: 8 }));
  return out;
}

function extra(kind, color) {
  const out = [];
  const add = (g, c, o = { dark: 0.86 }) => out.push(paint(g, c, o));
  const bow = (x, y, z, ry, s = 1) => {
    for (const k of [-1, 1]) add(turn([[0.02, 0], [0.13, 0.17], [0.09, 0.26], [0.001, 0.27]], { seg: 10, rings: 8 }).scale(1, 1, 0.42).rotateZ(-k * 1.35).scale(s, s, s).rotateY(ry).translate(x, y, z), color);
    add(ball(0.062 * s, { detail: 1 }).translate(x, y, z), light(color, 0.35));
  };
  switch (kind) {
    case 'hood':
      add(deform(turn([[0.5, -0.36], [0.575, -0.05], [0.54, 0.27], [0.32, 0.52], [0.1, 0.72], [0.001, 0.86]], { seg: 26, bend: -0.05 }).rotateX(-0.32).translate(0, 0.05, -0.1), (v) => { if (v.z > 0.2) v.z = 0.2 + (v.z - 0.2) * 0.3; }), color);
      break;
    case 'straw':
      add(turn([[0.001, 0.2], [0.76, 0.17], [0.78, 0.21], [0.41, 0.28], [0.36, 0.5], [0.001, 0.54]], { seg: 26, rings: 18 }).rotateX(-0.2).translate(0, 0.14, -0.05), '#f2cf74', { grain: 1, dark: 0.85 });
      add(turn([[0.4, 0.27], [0.43, 0.32], [0.385, 0.39]], { seg: 26, rings: 6 }).rotateX(-0.2).translate(0, 0.14, -0.05), color);
      break;
    case 'headband':
      add(turn([[0.47, -0.05], [0.505, 0], [0.47, 0.06]], { seg: 28, rings: 8 }).rotateX(-0.3).translate(0, 0.21, -0.03), color);
      for (const s of [-1, 1]) add(tube([[0, 0.08, -0.5], [s * 0.12, -0.02, -0.7], [s * 0.24, -0.22, -0.86]], 0.06, 0.004), color);
      break;
    case 'leaf':
      for (const [x, r] of [[-0.13, 0.75], [0.13, -0.75]]) add(turn([[0.01, 0], [0.1, 0.12], [0.07, 0.24], [0.001, 0.36]], { seg: 10, rings: 8 }).scale(1, 1, 0.3).rotateZ(r).translate(x * 0.3, 0.5, 0), '#8fd860');
      break;
    case 'wizard':
      add(turn([[0.001, 0.2], [0.74, 0.18], [0.76, 0.22], [0.42, 0.3], [0.27, 0.62], [0.1, 1.0], [0.001, 1.2]], { seg: 22, rings: 16, bend: 0.3 }).rotateX(-0.2).translate(0, 0.12, -0.05), color);
      add(turn([[0.41, 0.28], [0.445, 0.34], [0.37, 0.41]], { seg: 24, rings: 6 }).rotateX(-0.2).translate(0.01, 0.125, -0.05), '#ffd45e');
      break;
    case 'ribbon': bow(0, 0.4, -0.42, 0, 1.25); for (const s of [-1, 1]) bow(s * 0.4, 0.28, -0.1, s * 1.1, 0.8); break;
    case 'beret':
      add(ball(0.5, { detail: 3, sy: 0.36, sx: 1.08 }).rotateZ(-0.2).translate(0.07, 0.43, -0.07), color);
      add(tube([[0.12, 0.58, -0.07], [0.15, 0.7, -0.07]], 0.03, 0.03, { seg: 4 }), dark(color, 0.8));
      break;
    case 'flower':
      for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; add(ball(0.07, { detail: 1 }).scale(1, 1, 0.5).translate(Math.cos(a) * 0.085, Math.sin(a) * 0.085, 0).rotateY(0.75).translate(0.34, 0.27, 0.26), '#fff3f6'); }
      add(ball(0.055, { detail: 1 }).translate(0.36, 0.27, 0.285), '#ffd45e');
      break;
    case 'goggles':
      for (const s of [-1, 1]) {
        add(turn([[0.001, 0], [0.13, 0], [0.145, 0.06], [0.1, 0.09], [0.001, 0.07]], { seg: 18, rings: 10 }).rotateX(Math.PI / 2 - 0.55).rotateY(s * 0.33).translate(s * 0.165, 0.37, 0.4), '#ffd45e');
        add(ball(0.095, { detail: 2 }).scale(1, 0.25, 1).rotateX(Math.PI / 2 - 0.55).rotateY(s * 0.33).translate(s * 0.19, 0.405, 0.455), '#8fe0ff', FLAT);
      }
      add(turn([[0.48, -0.035], [0.505, 0], [0.48, 0.04]], { seg: 28, rings: 6 }).rotateX(-0.42).translate(0, 0.21, -0.02), '#5a3a2c');
      break;
    case 'cat':
      for (const s of [-1, 1]) {
        add(turn([[0.16, 0], [0.12, 0.15], [0.001, 0.36]], { seg: 12, rings: 8 }).scale(1, 1, 0.5).rotateZ(-s * 0.34).translate(s * 0.27, 0.38, -0.02), color);
        add(turn([[0.095, 0], [0.07, 0.1], [0.001, 0.24]], { seg: 10, rings: 6 }).scale(1, 1, 0.4).rotateZ(-s * 0.34).translate(s * 0.27, 0.41, 0.045), '#ffc2b0');
      }
      break;
    default:
  }
  return out;
}

const cache = new Map();
function parts(theme, seat) {
  const key = theme.id + seat;
  if (cache.has(key)) return cache.get(key);
  const [style, hairColor, iris, item] = LOOKS[seat % 12];
  const color = theme.players[seat % 12];
  const skin = theme.skin[(seat * 5) % theme.skin.length];
  const trim = '#fff3dc';
  const body = merge([
    // 靴子與腿
    ...[-1, 1].flatMap((s) => [
      paint(tube([[s * 0.13, 0.12, 0], [s * 0.125, 0.3, 0], [s * 0.11, 0.5, 0]], 0.085, 0.1, { seg: 6 }), '#3a2d4a'),
      paint(puff(0.19, 0.2, 0.31, { r: 0.42, taper: -0.2 }).translate(s * 0.14, 0, 0.05), '#5c3a2e', { dark: 0.8 }),
      paint(turn([[0.1, 0], [0.13, 0.04], [0.1, 0.08]], { seg: 12, rings: 6 }).translate(s * 0.135, 0.18, 0), trim),
    ]),
    // 收腰外衣、腰帶、奶油色滾邊的裙襬
    paint(turn([[0.001, 0.4], [0.3, 0.38], [0.375, 0.36], [0.385, 0.4], [0.3, 0.55], [0.205, 0.7], [0.225, 0.84], [0.17, 0.99], [0.001, 1.0]], { seg: 28, rings: 14, lobes: 7, lobeAmp: 0.045 }), color, { dark: 0.9 }),
    paint(turn([[0.33, 0.33], [0.4, 0.35], [0.395, 0.41], [0.33, 0.42]], { seg: 28, rings: 8, lobes: 7, lobeAmp: 0.045 }), trim),
    paint(turn([[0.19, 0.655], [0.232, 0.665], [0.232, 0.725], [0.19, 0.735]], { seg: 22, rings: 8 }), '#5c3a2e'),
    paint(puff(0.1, 0.09, 0.05, { r: 0.25 }).translate(0, 0.65, 0.225), '#ffd45e'),
    paint(puff(0.05, 0.2, 0.03, { r: 0.4 }).translate(0, 0.745, 0.205), trim),
    // 披風：從肩膀往後張開
    paint(deform(puff(1, 0.74, 0.05, { r: 0.45, seg: 4, wobble: 0 }), (v) => {
      const t = 1 - v.y / 0.74;
      const ang = Math.PI + v.x * (3.3 + t * 0.35);
      const r = 0.25 + t * 0.27 + Math.cos(v.x * 22) * 0.025 * t + v.z;
      v.set(Math.sin(ang) * r, 0.27 + v.y, Math.cos(ang) * r * (1 + t * 0.12));
    }), dark(color, 0.8), { dark: 0.9, top: dark(color, 0.92) }),
    // 領巾
    paint(turn([[0.13, 0.9], [0.27, 0.95], [0.25, 1.04], [0.12, 1.07]], { seg: 20, rings: 10 }), light(color, 0.3)),
    paint(ball(0.062, { detail: 2 }).translate(0, 0.97, 0.265), '#ffd45e'),
  ]);
  const face = deform(ball(0.44, { detail: 3 }), (v) => {
    if (v.y < 0.02) {
      const t = Math.min(1, (0.02 - v.y) / 0.44);
      v.x *= 1 - 0.36 * t * t; // 收尖的下巴
      v.z *= 1 - 0.12 * t * t;
      if (v.z > 0) v.z += 0.035 * t;
    }
    v.z *= 0.95;
  });
  const head = merge([
    paint(face, skin, SKIN),
    ...[-1, 1].map((s) => paint(ball(0.085).scale(0.5, 1.1, 0.8).translate(s * 0.43, -0.04, 0.0), skin, SKIN)),
    ...[-1, 1].map((s) => paint(ball(0.075, { detail: 2 }).scale(1, 0.5, 0.2).rotateY(s * 0.6).translate(s * 0.245, -0.165, 0.322), new THREE.Color(skin).lerp(new THREE.Color('#ff5f5f'), 0.36), FLAT)),
    ...hair(style, hairColor),
    ...extra(item, color),
  ]);
  const arm = merge([
    paint(tube([[0, 0, 0], [0.1, -0.13, 0.04], [0.13, -0.3, 0.12]], 0.085, 0.1, { seg: 9, rad: 9 }), trim),
    paint(turn([[0.09, 0], [0.12, 0.03], [0.1, 0.08]], { seg: 14, rings: 6 }).rotateX(0.4).translate(0.13, -0.35, 0.11), color),
    paint(ball(0.078).translate(0.132, -0.375, 0.15), skin, SKIN),
  ]);
  // 左手是鏡像。直接翻面會讓墨線內外顛倒，所以另外做一份
  const armL = arm.clone().scale(-1, 1, 1);
  const ix = armL.index.array;
  for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]];
  armL.computeVertexNormals();
  const out = { body, head, arm, armL, color, eyes: eyes(iris) };
  cache.set(key, out);
  return out;
}

/** 動漫眼睛：上睫毛、漸層瞳色、兩顆高光。平塗不受光影影響 */
function eyes(iris) {
  const list = [];
  for (const s of [-1, 1]) {
    const eye = [
      paint(ball(0.1, { detail: 2 }).scale(0.86, 1.15, 0.2), '#ffffff', FLAT),
      paint(ball(0.083, { detail: 2 }).scale(0.84, 1.24, 0.2).translate(-s * 0.006, -0.004, 0.009), dark(iris, 0.42), FLAT),
      paint(ball(0.07, { detail: 2 }).scale(0.8, 1.02, 0.2).translate(-s * 0.006, -0.022, 0.014), light(iris, 0.45), { ...FLAT, top: iris }),
      paint(ball(0.032, { detail: 1 }).scale(0.85, 1.35, 0.2).translate(-s * 0.006, -0.002, 0.026), '#1e1226', FLAT),
      paint(ball(0.027, { detail: 1 }).scale(1, 1.1, 0.25).translate(0.024, 0.048, 0.031), '#ffffff', FLAT),
      paint(ball(0.014, { detail: 1 }).scale(1, 1, 0.25).translate(-0.026, -0.052, 0.03), '#ffffff', FLAT),
      paint(tube([[-s * 0.082, 0.062, 0.012], [-s * 0.03, 0.112, 0.022], [s * 0.05, 0.106, 0.016], [s * 0.102, 0.045, -0.012]], 0.011, 0.024, { seg: 10, rad: 6 }), '#24142c', FLAT),
      paint(tube([[-s * 0.075, 0.185, 0.015], [0, 0.208, 0.016], [s * 0.085, 0.178, -0.012]], 0.012, 0.007, { seg: 7, rad: 5 }), '#3a2230', FLAT),
    ];
    for (const g of eye) list.push(place(g, [s * 0.165, 0, 0], [0.02, s * 0.4, 0]));
  }
  return merge(list);
}

let shared;
function common() {
  if (shared) return shared;
  const fur = '#5b5470';
  shared = {
    shut: merge([-1, 1].flatMap((s) => [
      place(paint(tube([[-0.085, 0.01, 0], [0, -0.032, 0.014], [0.085, 0.01, 0]], 0.014, 0.014, { seg: 9, rad: 6 }), '#24142c', FLAT), [s * 0.165, 0, 0], [0, s * 0.4, 0]),
      place(paint(tube([[-0.07, 0.17, 0], [0, 0.19, 0.012], [0.07, 0.17, 0]], 0.01, 0.01, { seg: 6, rad: 5 }), '#3a2230', FLAT), [s * 0.165, 0, 0], [0, s * 0.4, 0]),
    ])),
    mouth: paint(ball(0.05, { detail: 2 }).scale(1, 0.9, 0.3), '#a83a46', FLAT),
    wolfHead: merge([-1, 1].flatMap((s) => [
      paint(turn([[0.19, 0], [0.15, 0.22], [0.001, 0.54]], { seg: 12, rings: 10 }).scale(1, 1, 0.45).rotateZ(-s * 0.3).translate(s * 0.29, 0.34, -0.04), fur),
      paint(turn([[0.11, 0], [0.085, 0.15], [0.001, 0.37]], { seg: 10, rings: 8 }).scale(1, 1, 0.35).rotateZ(-s * 0.3).translate(s * 0.29, 0.38, 0.035), '#ffb0a0'),
      paint(turn([[0.022, 0], [0.001, 0.075]], { seg: 6, rings: 3 }).rotateX(Math.PI).translate(s * 0.035, -0.205, 0.41), '#ffffff', FLAT),
    ])),
    tail: merge([[0, 0.26], [0.06, 0.2]].map(([o, r]) => paint(tube([[0, 0.5, -0.36], [0.16 + o, 0.42, -0.72], [0.42 + o, 0.66, -0.9], [0.5, 1.05 - o, -0.86]], r * 0.6, 0.004, { seg: 14, rad: 9 }), fur))),
  };
  return shared;
}

export function createVillager(theme, makeMaterial, seat, ink = null, models = null) {
  const p = parts(theme, seat);
  const f = common();
  const mat = makeMaterial();
  const root = new THREE.Group();
  const bodyG = new THREE.Group();
  const chibi = new THREE.Group(); // 內建造型，角色模型載好後就讓位
  bodyG.add(chibi);
  root.add(bodyG);
  const mesh = (g, parent, solid = true) => {
    const m = new THREE.Mesh(g, mat);
    m.castShadow = solid;
    m.receiveShadow = solid;
    if (ink && solid) m.add(new THREE.Mesh(g, ink));
    parent.add(m);
    return m;
  };
  mesh(p.body, chibi);
  const headG = new THREE.Group();
  headG.position.y = 1.38;
  chibi.add(headG);
  mesh(p.head, headG);
  const open = mesh(p.eyes, headG, false);
  const shut = mesh(f.shut, headG, false);
  open.position.set(0, -0.035, 0.385);
  shut.position.set(0, -0.06, 0.392);
  const mouth = mesh(f.mouth, headG, false);
  mouth.position.set(0, -0.232, 0.392);
  const armR = new THREE.Group();
  const armL = new THREE.Group();
  mesh(p.arm, armR);
  mesh(p.armL, armL);
  armR.position.set(0.2, 0.9, 0.04);
  armL.position.set(-0.2, 0.9, 0.04);
  chibi.add(armR, armL);

  const s = { sleep: 0, talk: 0, pop: 0, join: 0, walk: 0, raise: 0, out: 0, blink: 1 + seat * 0.6 };
  const goal = { sleep: 0, talk: 0, pop: 0, raise: 0, out: 0 };
  let special = null;
  let dead = null; // { t, kind }：被殺後過了幾秒
  let look = null;

  let avatar = null; // 揭曉前的模型
  let role = null; // 揭曉後的模型
  let roleNow = null;
  let gone = false;
  let ry = 0;
  let turnTo = 0;
  let fallback = !models; // 模型載不到才用內建造型，免得先閃出另一種畫風
  const show = () => {
    chibi.visible = fallback && !avatar && !role;
    if (avatar) avatar.root.visible = !role;
  };
  show();
  models?.avatar(seat, p.color).then((m) => {
    if (gone) return m?.dispose();
    if (!m) { fallback = true; show(); return; }
    avatar = m;
    s.join = 0;
    bodyG.add(m.root);
    show();
  });

  return {
    root, color: p.color, state: s, goal,
    get height() { return (role ?? avatar)?.height ?? 1.98; },
    /** 已經被擊中，不再走動或轉身 */
    get fallen() { return !!dead && dead.t > KILL.hit - 0.15; },
    lookAt(v) { look = v; },
    /** 身體中心的位置，倒下後鏡頭要跟著 */
    center(out) { return root.localToWorld(out.set(0, 1.05, 0).applyEuler(bodyG.rotation).add(bodyG.position)); },
    /** 開始演被殺。沒有呼叫過就出局的人，直接是躺著的樣子 */
    kill(kind) { dead = { t: 0, kind }; goal.out = 1; },
    setRole(roleId, team) {
      if ((roleId ?? null) === roleNow) return;
      roleNow = roleId ?? null;
      special?.forEach((m) => m.removeFromParent());
      special = null;
      role?.dispose();
      role = null;
      show();
      if (!roleId) return;
      if (team === 'wolf') special = [mesh(f.wolfHead, headG), mesh(f.tail, chibi)];
      models?.role(roleId, p.color, seat).then((m) => {
        if (!m) return;
        if (gone || roleNow !== roleId) return m.dispose();
        role = m;
        bodyG.add(m.root);
        show();
      });
    },
    update(t, dt) {
      for (const k in goal) s[k] += (goal[k] - s[k]) * Math.min(1, dt * (k === 'talk' ? 16 : 5));
      if (goal.out > 0.5) dead ??= { t: DEAD, kind: 'vote' }; else dead = null;
      if (dead) dead.t += dt;
      s.join = Math.min(1, s.join + dt * 1.7);
      const o = seat * 1.7;
      // 出現時彈一下
      const j = s.join;
      const pop = j < 1 ? 1 + Math.sin(j * Math.PI * 2.4) * 0.22 * (1 - j) : 1;
      const breathe = Math.sin(t * (s.sleep > 0.5 ? 1.25 : 2) + o) * (s.sleep > 0.5 ? 0.026 : 0.014);
      const sy = Math.min(1, j * 2.4) * pop * (1 + breathe + s.talk * 0.05 * Math.sin(t * 15));
      bodyG.scale.set((2 - sy) * 0.5 + 0.5 * Math.min(1, j * 3), Math.max(0.001, sy), (2 - sy) * 0.5 + 0.5 * Math.min(1, j * 3));
      const hop = s.walk > 0.01 ? Math.abs(Math.sin(t * 9)) * 0.1 * s.walk : 0;
      bodyG.position.y = hop + s.pop * Math.abs(Math.sin(t * 5)) * 0.05;
      bodyG.rotation.z = Math.sin(t * 9) * 0.07 * s.walk + Math.sin(t * 0.9 + o) * 0.02;
      bodyG.rotation.x = s.walk * 0.1;
      bodyG.position.x = bodyG.position.z = 0;
      bodyG.rotation.y = 0;
      const d = dead && deathPose(dead.kind, dead.t);
      if (d) {
        bodyG.scale.setScalar(1);
        // 跪下後以膝蓋為軸倒下，身體不會陷進地面
        bodyG.rotation.set(d.tilt, d.yaw * 1.15 * (seat % 2 ? 1 : -1), d.roll, 'YXZ');
        bodyG.position.set(0, d.drop, 0).applyEuler(bodyG.rotation).multiplyScalar(-1);
        bodyG.position.y += d.lift;
        bodyG.position.z += d.back;
        d.shut = dead.t > KILL.knee ? 1 : 0;
        d.gasp = dead.t < KILL.ground ? Math.min(1, dead.t * 1.4) : 0.15;
      } else bodyG.rotation.order = 'XYZ';
      const gray = dead ? Math.min(1, Math.max(0, (dead.t - KILL.hit) / 1.3)) * 0.72 : 0;
      for (const m of [avatar, role]) m?.setDead(gray);
      mat.userData.uDead.value = gray;
      ry = Math.sin(t * 0.5 + o * 2) * 0.22;
      if (look) {
        const a = Math.atan2(look.x - root.position.x, look.z - root.position.z) - root.rotation.y;
        ry = THREE.MathUtils.clamp(Math.atan2(Math.sin(a), Math.cos(a)), -1, 1);
      }
      headG.rotation.y += (ry * (1 - s.sleep) - headG.rotation.y) * Math.min(1, dt * 4);
      headG.rotation.x = s.sleep * (0.3 + Math.sin(t * 1.25 + o) * 0.05) - s.talk * 0.1;
      headG.rotation.z = s.sleep * 0.2 * (seat % 2 ? 1 : -1) + Math.sin(t * 0.7 + o) * 0.03;
      s.blink -= dt;
      if (s.blink < -0.13) s.blink = 2 + ((seat * 7 + Math.floor(t * 10)) % 30) / 10;
      const closed = s.sleep > 0.5 || s.blink < 0 || s.out > 0.5;
      const model = role ?? avatar;
      if (model) { turnTo += (ry * (1 - s.sleep) - turnTo) * Math.min(1, dt * 4); model.update(t, s, turnTo, closed, d); model.setPop(s.pop); return; }
      open.visible = !closed;
      shut.visible = closed;
      const m = 0.24 + s.talk * (0.9 + 0.7 * Math.sin(t * 21 + o));
      mouth.scale.set(1 - s.talk * 0.1, Math.max(0.24, m), 1);
      armR.rotation.z = 0.15 + Math.sin(t * 1.6 + o) * 0.05 + s.raise * 2.1 + s.talk * 0.35;
      armR.rotation.x = -s.raise * 0.5 + Math.sin(t * 9) * 0.5 * s.walk - s.talk * 0.5 * (0.5 + 0.5 * Math.sin(t * 5));
      armL.rotation.z = -0.15 - Math.sin(t * 1.6 + o + 1) * 0.05;
      armL.rotation.x = -Math.sin(t * 9) * 0.5 * s.walk;
      mat.userData.uPop.value = s.pop;
    },
    dispose() { gone = true; avatar?.dispose(); role?.dispose(); mat.dispose(); root.removeFromParent(); },
  };
}
