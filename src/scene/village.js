// 村莊：廣場、會歪頭的圓房子、蓬鬆的樹、村口拱門。全部靜態物件合併，手機也畫得動。
import * as THREE from 'three';
import { rng, puff, ball, turn, tube, place, paint, merge, deform } from './shapes.js';

const TAU = Math.PI * 2;

/** 小路從村口 (0, 30) 彎進廣場 */
export const pathX = (z) => Math.sin(z * 0.16) * 1.9 * THREE.MathUtils.smoothstep(z, 6, 15);

export function groundHeight(x, z) {
  const d = Math.hypot(x, z);
  const far = THREE.MathUtils.smoothstep(d, 13, 40);
  const p = 1 - THREE.MathUtils.smoothstep(Math.abs(x - pathX(z)), 1.2, 4.5) * 1;
  const roll = Math.sin(x * 0.21 + 1) * Math.cos(z * 0.17) * 1.5 + Math.sin(x * 0.09 - z * 0.12) * 1.8 + 1.1;
  return roll * far * (z > 0 ? 1 - p * 0.9 : 1);
}

function ground(theme, rnd) {
  const c = theme.colors;
  const g = new THREE.CircleGeometry(1, 96, 0, TAU);
  g.dispose();
  // 內密外疏的同心網格
  const rings = 62;
  const seg = 120;
  const pos = [];
  const idx = [];
  for (let i = 0; i <= rings; i++) {
    const r = 70 * Math.pow(i / rings, 1.7);
    for (let j = 0; j < seg; j++) {
      const a = (j / seg) * TAU;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      pos.push(x, groundHeight(x, z), z);
      if (i < rings) {
        const k = i * seg + j;
        const n = i * seg + ((j + 1) % seg);
        idx.push(k, n, k + seg, n, n + seg, k + seg);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  paint(geo, '#fff', { dark: 1 });
  const cols = geo.attributes.color;
  const grass = c.grass.map((x) => new THREE.Color(x));
  const path = c.path.map((x) => new THREE.Color(x));
  const col = new THREE.Color();
  const t2 = new THREE.Color();
  for (let i = 0; i < cols.count; i++) {
    const x = pos[i * 3];
    const z = pos[i * 3 + 2];
    const d = Math.hypot(x, z);
    const n = Math.sin(x * 0.8 + Math.sin(z * 0.6) * 1.5) * 0.5 + 0.5;
    col.lerpColors(grass[0], grass[1], n).lerp(grass[2], Math.max(0, Math.sin(x * 0.33 - z * 0.41)) * 0.6);
    const edge = Math.sin(Math.atan2(z, x) * 9) * 0.25 + Math.sin(x * 2 + z * 3) * 0.12;
    const plaza = 1 - THREE.MathUtils.smoothstep(d + edge, 6.1, 7.6);
    const road = z > 3 ? 1 - THREE.MathUtils.smoothstep(Math.abs(x - pathX(z)) + edge * 0.6, 1.1, 2.0) : 0;
    const p = Math.max(plaza, road);
    t2.lerpColors(path[0], path[1], Math.min(1, n * 0.7 + (d < 6 ? 0.3 : 0)));
    col.lerp(t2, p);
    cols.setXYZ(i, col.r, col.g, col.b);
  }
  return geo;
}

function cobbles(theme, rnd) {
  const out = [];
  for (let r = 1.75; r < 6.7; r += 0.62) {
    const n = Math.floor((TAU * r) / 0.78);
    const off = rnd() * 6;
    for (let i = 0; i < n; i++) {
      if (r > 2.4 && rnd() < 0.18 + (r > 5.6 ? 0.35 : 0)) continue;
      const a = off + (i / n) * TAU + rnd.range(-0.03, 0.03);
      const s = rnd.range(0.27, 0.36);
      const g = ball(1, { detail: 1, lump: 0.1, seed: rnd() * 9 });
      place(g, [Math.cos(a) * r, 0.005, Math.sin(a) * r], [0, -a + rnd.range(-0.2, 0.2), 0], [s * 0.86, 0.075, s * 1.12]);
      out.push(paint(g, rnd.pick(theme.colors.cobble), { dark: 0.8, grain: 3, jitter: 0.06, rnd }));
    }
  }
  return out;
}

const WOOD = { grain: 1, dark: 0.66 };

/** 兩側下垂、屋脊微彎的瓦片屋頂 */
function gableRoof(w, d, h, y, color, rnd, { bend = 0.12 } = {}) {
  const out = [];
  const rows = 7;
  const over = 0.45;
  for (const side of [-1, 1]) {
    const under = [];
    for (let i = 0; i < rows; i++) {
      const t = (i + 0.35) / rows; // 0 屋簷 1 屋脊
      const x = side * (w / 2 + over) * (1 - t);
      // 屋簷往外翹，屋脊較陡
      const yy = y + h * (Math.pow(t, 1.25)) - 0.1;
      const slope = Math.atan2(h * 1.25 * Math.pow(Math.max(t, 0.05), 0.25), w / 2 + over);
      const n = Math.round((d + over * 2) / 0.52);
      for (let j = 0; j <= n; j++) {
        const z = -d / 2 - over + ((j + (i % 2) * 0.5) / n) * (d + over * 2);
        if (z > d / 2 + over + 0.05) continue;
        const sag = -Math.cos((z / (d / 2 + over)) * 1.4) * bend + bend;
        const g = ball(1, { detail: 1 });
        place(g, [x, yy + sag + rnd.range(-0.015, 0.015), z], [0, 0, -side * slope + rnd.range(-0.05, 0.05)], [0.44, 0.1, 0.31]);
        out.push(paint(g, color, { dark: 0.7, jitter: 0.09, grain: 3, rnd }));
      }
    }
    const slab = puff(Math.hypot(w / 2 + over, h) * 0.98, 0.14, d + over * 1.7, { r: 0.4, wobble: 0 });
    place(slab, [side * (w / 4 + over / 2), y + h * 0.44 - 0.2, 0], [0, 0, -side * Math.atan2(h, w / 2 + over)]);
    under.push(paint(slab, new THREE.Color(color).multiplyScalar(0.55), { dark: 0.8 }));
    out.push(...under);
  }
  const ridge = tube([[0, y + h + 0.1, -d / 2 - over - 0.12], [0, y + h - 0.02, 0], [0, y + h + 0.1, d / 2 + over + 0.12]], 0.17, 0.17);
  out.push(paint(ridge, new THREE.Color(color).multiplyScalar(0.82), { grain: 3, dark: 0.8 }));
  return out;
}

/** 巫師帽一樣彎下來的尖屋頂 */
function hatRoof(r, h, y, bend, color, rnd) {
  const out = [];
  const rows = 9;
  for (let i = 0; i < rows; i++) {
    const t = i / rows;
    const rr = r * (Math.pow(1 - t, 1.25) + 0.03) + 0.05;
    const n = Math.max(5, Math.round((TAU * rr) / 0.5));
    for (let j = 0; j < n; j++) {
      const a = ((j + (i % 2) * 0.5) / n) * TAU;
      const g = ball(1, { detail: 1 });
      const lean = 0.75 + t * 0.55;
      place(g, [0, 0, 0], [0, 0, -lean], [0.4 * (1 - t * 0.35), 0.1, 0.33 * (1 - t * 0.25)]);
      place(g, [rr, 0, 0]);
      place(g, [bend * t * t, y + h * t, 0], [0, a, 0]);
      out.push(paint(g, color, { dark: 0.7, jitter: 0.09, grain: 3, rnd }));
    }
  }
  const core = turn([[r * 0.97, -0.12], [r * 0.72, h * 0.22], [r * 0.4, h * 0.52], [r * 0.14, h * 0.85], [0.02, h * 1.06]], { bend: bend * 1.05 });
  out.push(paint(place(core, [0, y, 0]), new THREE.Color(color).multiplyScalar(0.6), { dark: 0.8 }));
  out.push(paint(ball(0.16).translate(bend * 1.1, y + h * 1.06, 0), '#ffd27a', { dark: 0.9 }));
  return out;
}

function windowSet(theme, [x, y, z], ry, s = 1, rnd) {
  const c = theme.colors;
  const parts = [];
  const add = (g, col, o) => parts.push(paint(g, col, o));
  add(ball(1, { detail: 2 }).scale(0.34, 0.42, 0.06), c.glass, { glow: 1 });
  const ring = [];
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * TAU;
    ring.push([Math.cos(a) * 0.36, Math.sin(a) * 0.44, 0.04]);
  }
  add(tube(ring, 0.07, 0.07, { seg: 28, rad: 6 }), c.wood[0], WOOD);
  add(tube([[0, -0.4, 0.07], [0, 0.4, 0.07]], 0.03, 0.03, { seg: 4, rad: 5 }), c.wood[0], WOOD);
  add(tube([[-0.33, 0, 0.07], [0.33, 0, 0.07]], 0.03, 0.03, { seg: 4, rad: 5 }), c.wood[0], WOOD);
  add(puff(0.86, 0.16, 0.26, { r: 0.4 }).translate(0, -0.62, 0.1), c.wood[1], WOOD);
  for (let i = 0; i < 5; i++) {
    add(ball(0.09, { detail: 1 }).translate(-0.32 + i * 0.16, -0.42 + (i % 2) * 0.05, 0.16), rnd.pick(c.flower), { dark: 0.85 });
  }
  for (const g of parts) place(place(g, [0, 0, 0], [0, 0, 0], s), [x, y, z], [0, ry, 0]);
  return parts;
}

function door(theme, [x, y, z], ry, s, color) {
  const c = theme.colors;
  const parts = [];
  const slab = turn([[0.001, 0], [0.5, 0.02], [0.53, 0.5], [0.52, 1.0], [0.34, 1.34], [0.001, 1.46]], { seg: 18 }).scale(1, 1, 0.16);
  parts.push(paint(slab, color, { grain: 1, dark: 0.75 }));
  parts.push(paint(tube([[-0.56, 0, 0.02], [-0.6, 0.6, 0.02], [-0.5, 1.2, 0.02], [0, 1.56, 0.02], [0.5, 1.2, 0.02], [0.6, 0.6, 0.02], [0.56, 0, 0.02]], 0.1, 0.1, { seg: 24 }), c.wood[2], WOOD));
  parts.push(paint(ball(0.06, { detail: 1 }).translate(0.3, 0.7, 0.12), '#ffd27a', { dark: 0.9 }));
  parts.push(paint(ball(0.12, { detail: 1 }).scale(1, 1, 0.5).translate(0, 1.02, 0.07), c.glass, { glow: 1 }));
  parts.push(paint(puff(1.4, 0.16, 0.6, { r: 0.45 }).translate(0, -0.04, 0.3), c.stone[1], { grain: 3 }));
  for (const g of parts) place(place(g, [], [], s), [x, y, z], [0, ry, 0]);
  return parts;
}

/** 鐘塔的鐘面 */
function clockFace(theme, [x, y, z]) {
  const c = theme.colors;
  const ring = Array.from({ length: 17 }, (_, i) => [Math.cos((i / 16) * TAU) * 0.6, Math.sin((i / 16) * TAU) * 0.6, 0.05]);
  const parts = [
    paint(ball(1, { detail: 3 }).scale(0.6, 0.6, 0.07), c.cream, { glow: 0.7, dark: 1 }),
    paint(tube(ring, 0.075, 0.075, { seg: 40, rad: 7 }), c.gold, { dark: 0.8 }),
    paint(tube([[0, 0, 0.1], [0, 0.4, 0.09]], 0.035, 0.02, { seg: 3, rad: 5 }), '#1a1d4a', { grain: 4 }),
    paint(tube([[0, 0, 0.1], [0.24, -0.12, 0.09]], 0.04, 0.025, { seg: 3, rad: 5 }), '#1a1d4a', { grain: 4 }),
  ];
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; parts.push(paint(ball(i % 3 ? 0.022 : 0.042, { detail: 1 }).translate(Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0.075), '#1a1d4a', { grain: 4 })); }
  return parts.map((g) => g.translate(x, y, z));
}

/** 掛在房子之間的燈串 */
function lightString(theme, a, b, sag) {
  const at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t];
  const out = [paint(tube([0, 0.17, 0.34, 0.5, 0.66, 0.83, 1].map(at), 0.022, 0.022, { seg: 18, rad: 4 }), '#20244f')];
  const n = Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.95);
  for (let i = 1; i < n; i++) { const p = at(i / n); out.push(paint(ball(0.12, { detail: 1, sy: 1.2 }).translate(p[0], p[1] - 0.14, p[2]), theme.colors.glass, { glow: 1 })); }
  return out;
}

function chimney(theme, [x, y, z]) {
  const c = theme.colors;
  return [
    paint(tube([[x, y, z], [x + 0.06, y + 0.6, z], [x - 0.04, y + 1.25, z]], 0.27, 0.22, { seg: 10, rad: 10 }), c.stone[0], { grain: 3 }),
    paint(ball(0.3, { detail: 2 }).scale(1, 0.35, 1).translate(x - 0.04, y + 1.2, z), c.stone[1], { grain: 3 }),
  ];
}

function cottage(theme, seed) {
  const rnd = rng(seed);
  const c = theme.colors;
  const w = rnd.range(3.0, 3.5);
  const d = rnd.range(2.8, 3.2);
  const h = rnd.range(1.9, 2.2);
  const roof = c.roof[seed % c.roof.length];
  const list = [];
  list.push(paint(puff(w + 0.25, 0.55, d + 0.25, { r: 0.35, wobble: 0.05 }).translate(0, -0.1, 0), c.stone[0], { grain: 3 }));
  list.push(paint(puff(w, h + 0.3, d, { r: 0.22, seg: 5, taper: 0.12, wobble: 0.05 }).translate(0, 0.1, 0), c.plaster[seed % c.plaster.length], { grain: 2, dark: 0.74 }));
  // 山牆
  for (const s of [-1, 1]) {
    const g = turn([[0.001, 0], [w * 0.5, 0.02], [w * 0.4, 0.45], [w * 0.2, 1.05], [0.001, 1.5]], { seg: 18 }).scale(1.0, 1.05, 0.22);
    list.push(paint(g.translate(0, h + 0.1, s * (d / 2 - 0.14)), c.plaster[seed % c.plaster.length], { grain: 2, dark: 0.92 }));
  }
  // 木樑
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    list.push(paint(tube([[sx * w * 0.47, 0.1, sz * d * 0.47], [sx * w * 0.49, h * 0.5, sz * d * 0.49], [sx * w * 0.52, h + 0.25, sz * d * 0.52]], 0.13, 0.15, { seg: 6 }), c.wood[0], WOOD));
  }
  for (const sz of [-1, 1]) {
    list.push(paint(tube([[-w * 0.53, h + 0.12, sz * d * 0.525], [0, h + 0.06, sz * d * 0.545], [w * 0.53, h + 0.12, sz * d * 0.525]], 0.13, 0.13, { seg: 8 }), c.wood[1], WOOD));
  }
  list.push(...gableRoof(w + 0.3, d + 0.2, 1.75, h + 0.2, roof, rnd));
  list.push(...door(theme, [rnd.range(-0.5, -0.35), 0.12, d / 2 + 0.05], 0, 1.05, rnd.pick(c.door)));
  list.push(...windowSet(theme, [0.88, 1.32, d / 2 + 0.1], 0, 0.92, rnd));
  list.push(...windowSet(theme, [0, h + 0.85, d / 2 + 0.1], 0, 0.62, rnd));
  list.push(...windowSet(theme, [w / 2 + 0.12, 1.3, 0], Math.PI / 2, 0.9, rnd));
  list.push(...windowSet(theme, [-w / 2 - 0.12, 1.3, 0], -Math.PI / 2, 0.9, rnd));
  list.push(...chimney(theme, [w * 0.24, h + 1.1, -d * 0.22]));
  return merge(list);
}

function roundHouse(theme, seed, tall = 1) {
  const rnd = rng(seed);
  const c = theme.colors;
  const list = [];
  const h = 2.3 * tall;
  const r = 1.65;
  const wall = c.plaster[(seed + 1) % c.plaster.length];
  list.push(paint(turn([[0.01, 0], [r * 1.1, 0], [r * 1.14, 0.25], [r * 1.02, 0.5], [r * 0.9, 0.55]], { seg: 24 }), c.stone[0], { grain: 3 }));
  list.push(paint(turn([[r * 0.98, 0.1], [r * 1.02, h * 0.35], [r * 0.92, h * 0.7], [r * 1.02, h], [r * 0.6, h + 0.3]], { seg: 28 }), wall, { grain: 2, dark: 0.74 }));
  list.push(...hatRoof(r * 1.45, 3.0, h, rnd.range(0.55, 0.95) * (rnd() < 0.5 ? -1 : 1), c.roof[seed % c.roof.length], rnd));
  list.push(...door(theme, [0, 0.12, r * 1.0], 0, 1.05, rnd.pick(c.door)));
  for (const a of [0.95, -0.95, 2.4]) list.push(...windowSet(theme, [Math.sin(a) * r * 1.0, 1.35, Math.cos(a) * r * 1.0], a, 0.85, rnd));
  if (tall > 1.2) list.push(...clockFace(theme, [0, h - 0.62, r * 0.98]));
  return merge(list);
}

function tree(theme, seed, lite) {
  const rnd = rng(seed);
  const c = theme.colors;
  const list = [];
  const b = rnd.range(-0.35, 0.35);
  list.push(paint(tube([[0, -0.2, 0], [b * 0.3, 0.7, 0], [b, 1.7, 0.05], [b * 1.3, 2.5, 0]], 0.3, 0.15, { seg: 12, rad: 9 }), c.wood[0], WOOD));
  list.push(paint(tube([[b * 0.8, 1.5, 0], [b + 0.5, 2.0, 0.1], [b + 0.85, 2.3, 0.1]], 0.12, 0.07, { seg: 7 }), c.wood[0], WOOD));
  const leaf = c.leaf[seed % c.leaf.length];
  const top = new THREE.Color(leaf).lerp(new THREE.Color('#bfe6ff'), 0.32);
  const blobs = [[0, 3.1, 0, 1.15], [0.85, 2.65, 0.2, 0.78], [-0.85, 2.7, -0.1, 0.82], [0.2, 2.55, 0.8, 0.75], [-0.1, 2.6, -0.85, 0.75], [0.35, 3.85, 0.1, 0.72]];
  for (const [x, y, z, r] of blobs) {
    const k = rnd.range(0.9, 1.12);
    list.push(paint(ball(r * k, { detail: lite ? 2 : 3, lump: 0.09, seed: rnd() * 9, sy: 0.88 }).translate(b * 1.2 + x, y, z), leaf, { top, dark: 0.62, sway: 0.8, jitter: 0.05, rnd }));
  }
  // 外層的小葉團，讓樹冠蓬鬆
  for (let i = 0; i < 15; i++) {
    const a = i * 2.4;
    const y = 2.35 + (i / 15) * 1.9;
    const r = 1.35 * Math.sqrt(Math.max(0.08, 1 - ((y - 2.9) / 1.6) ** 2));
    list.push(paint(ball(rnd.range(0.32, 0.5), { detail: lite ? 1 : 2, lump: 0.08, seed: i }).translate(b * 1.2 + Math.cos(a) * r, y, Math.sin(a) * r), leaf, { top, dark: 0.66, sway: 0.9, jitter: 0.08, rnd }));
  }
  return merge(list);
}

function pine(theme, seed) {
  const rnd = rng(seed);
  const c = theme.colors;
  const list = [paint(tube([[0, -0.2, 0], [0.03, 0.6, 0], [0, 1.3, 0]], 0.24, 0.17), c.wood[2], WOOD)];
  const base = c.pine[seed % 2];
  const top = new THREE.Color(base).lerp(new THREE.Color('#a8dcf0'), 0.3);
  for (let i = 0; i < 4; i++) {
    const r = 1.4 - i * 0.29;
    const g = turn([[0.01, 0.12], [r * 0.7, -0.02], [r, -0.14], [r * 0.92, 0.1], [r * 0.5, 0.62], [0.12, 1.2], [0.001, 1.32]], { seg: 28, lobes: 7, lobeAmp: 0.09, bend: rnd.range(-0.06, 0.12) });
    g.rotateY(rnd() * 3);
    list.push(paint(g.translate(rnd.range(-0.04, 0.04), 0.85 + i * 0.78, 0), base, { top, dark: 0.6, sway: 0.35 + i * 0.15 }));
  }
  return merge(list);
}

function lampPost(theme) {
  const c = theme.colors;
  return merge([
    paint(tube([[0, 0, 0], [0.05, 1.2, 0], [0, 2.2, 0], [0.3, 2.62, 0], [0.62, 2.5, 0]], 0.1, 0.055, { seg: 18 }), c.wood[2], WOOD),
    paint(ball(0.22, { detail: 1 }).scale(1, 0.5, 1).translate(0, 0.03, 0), c.stone[0], { grain: 3 }),
    paint(turn([[0.02, 0], [0.17, 0.03], [0.21, 0.2], [0.15, 0.38], [0.02, 0.42]], { seg: 14 }).translate(0.62, 2.0, 0), c.glass, { glow: 1 }),
    paint(turn([[0.24, 0], [0.13, 0.1], [0.02, 0.19]], { seg: 14 }).translate(0.62, 2.37, 0), c.wood[2], WOOD),
  ]);
}

function props(theme, rnd) {
  const c = theme.colors;
  const out = [];
  const at = (list, x, z, ry = 0, s = 1) => list.forEach((g) => out.push(place(g, [x, groundHeight(x, z), z], [0, ry, 0], s)));
  const pumpkin = () => {
    const list = [paint(tube([[0, 0.42, 0], [0.03, 0.56, 0], [0.12, 0.62, 0]], 0.06, 0.04, { seg: 6 }), c.pine[0])];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      list.push(paint(ball(0.26, { detail: 1 }).scale(0.8, 0.95, 0.62).translate(0.2, 0.25, 0).rotateY(a), c.pumpkin, { dark: 0.62 }));
    }
    return list;
  };
  const barrel = () => [
    paint(turn([[0.01, 0], [0.34, 0.01], [0.46, 0.45], [0.35, 0.9], [0.28, 0.9], [0.27, 0.82], [0.01, 0.82]], { seg: 18, rings: 24 }), c.wood[1], WOOD),
    ...[0.22, 0.68].map((y) => paint(turn([[0.4, -0.05], [0.47, 0], [0.4, 0.05]], { seg: 18, rings: 6 }).translate(0, y, 0), c.stone[0], { dark: 0.8 })),
  ];
  const mushroom = (col) => [
    paint(turn([[0.1, 0], [0.07, 0.14], [0.08, 0.26]], { seg: 10, rings: 6 }), c.cream),
    paint(turn([[0.02, 0.2], [0.25, 0.18], [0.24, 0.27], [0.13, 0.4], [0.001, 0.43]], { seg: 14, rings: 10 }), col, { dark: 0.75 }),
    ...[[0.1, 0.38, 0.08], [-0.12, 0.35, 0.06], [0.02, 0.37, -0.13]].map((p) => paint(ball(0.035, { detail: 1 }).translate(...p), c.cream)),
  ];
  const fence = (n) => {
    const list = [];
    for (let i = 0; i < n; i++) list.push(paint(puff(0.24, rnd.range(0.85, 1.0), 0.13, { r: 0.45, taper: -0.25 }).rotateZ(rnd.range(-0.07, 0.07)).translate(i * 0.42, -0.05, 0), c.cream, { ...WOOD, dark: 0.7 }));
    for (const y of [0.3, 0.62]) list.push(paint(tube([[-0.15, y, -0.05], [n * 0.2, y + 0.03, -0.06], [n * 0.42 - 0.25, y, -0.05]], 0.055, 0.055), c.cream, WOOD));
    return list;
  };
  at(pumpkin(), 7.4, 4.2, 0.4, 1.25); at(pumpkin(), 8.1, 4.8, 1.2, 0.85); at(pumpkin(), -7.2, -4.6, 2, 1.1);
  at(barrel(), -7.6, 3.4, 0, 1); at(barrel(), -8.4, 2.8, 1, 0.9); at(barrel(), 7.9, -3.2, 0.4, 1);
  for (let i = 0; i < 16; i++) {
    const a = rnd() * TAU; const r = rnd.range(7.6, 15);
    at(mushroom(rnd.pick(theme.colors.mushroom)), Math.cos(a) * r, Math.sin(a) * r, a, rnd.range(0.8, 1.7));
  }
  at(fence(6), 3.0, 11.2, -0.35); at(fence(6), -5.8, 11.0, 0.35); at(fence(5), 9.2, 1.6, -1.5); at(fence(5), -9.0, 0.6, 1.5);
  // 水井
  at([
    paint(turn([[0.8, 0], [0.86, 0.35], [0.8, 0.75], [0.62, 0.78], [0.58, 0.4]], { seg: 22 }), c.stone[0], { grain: 3 }),
    paint(turn([[0.001, 0.5], [0.62, 0.5]], { seg: 20, rings: 3 }), theme.colors.water),
    paint(tube([[-0.72, 0.5, 0], [-0.7, 1.3, 0], [-0.68, 1.95, 0]], 0.09, 0.09), c.wood[0], WOOD),
    paint(tube([[0.72, 0.5, 0], [0.7, 1.3, 0], [0.68, 1.95, 0]], 0.09, 0.09), c.wood[0], WOOD),
    ...hatRoof(1.05, 1.1, 1.85, 0.15, c.roof[0], rnd),
  ], 7.6, 7.9, 0.3, 1.05);
  // 拱門
  at([
    paint(tube([[-2.2, -0.2, 0], [-2.3, 1.6, 0], [-2.0, 3.1, 0]], 0.3, 0.24, { seg: 14, rad: 10 }), c.wood[0], WOOD),
    paint(tube([[2.2, -0.2, 0], [2.3, 1.6, 0], [2.0, 3.1, 0]], 0.3, 0.24, { seg: 14, rad: 10 }), c.wood[0], WOOD),
    paint(tube([[-2.7, 3.0, 0], [-1.2, 3.55, 0], [1.2, 3.55, 0], [2.7, 3.0, 0]], 0.24, 0.24, { seg: 20, rad: 10 }), c.wood[1], WOOD),
    // 木牌上的狼掌印
    paint(ball(0.66, { detail: 3 }).scale(1, 0.94, 0.2).translate(0, 3.72, 0.2), c.wood[1], WOOD),
    paint(ball(0.56, { detail: 3 }).scale(1, 0.94, 0.2).translate(0, 3.72, 0.26), c.cream, { dark: 0.92 }),
    paint(ball(0.21, { detail: 2 }).scale(1.12, 0.86, 0.3).translate(0, 3.58, 0.38), c.wood[2]),
    ...[[-0.25, 3.79, 0.09, 0.35], [-0.095, 3.94, 0.1, 0.12], [0.095, 3.94, 0.1, -0.12], [0.25, 3.79, 0.09, -0.35]].map(([x, y, r, a]) => paint(ball(r, { detail: 2 }).scale(0.82, 1.2, 0.4).rotateZ(a).translate(x, y, 0.38), c.wood[2])),
    ...[-1.55, 1.55].flatMap((x) => [
      paint(tube([[x, 3.35, 0], [x, 2.95, 0]], 0.03, 0.03, { seg: 4, rad: 5 }), c.wood[2]),
      paint(turn([[0.02, 0], [0.2, 0.05], [0.25, 0.25], [0.17, 0.46], [0.02, 0.5]], { seg: 14 }).translate(x, 2.5, 0), c.glass, { glow: 1 }),
    ]),
  ], pathX(17), 17);
  return out;
}

function logs(theme, rnd) {
  // 營火的石圈與柴
  const c = theme.colors;
  const out = [];
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * TAU;
    out.push(paint(place(ball(0.26, { detail: 2, lump: 0.1, seed: i }), [Math.cos(a) * 1.08, 0.1, Math.sin(a) * 1.08], [0, a, 0], [1, 0.78, 1.15]), rnd.pick(c.stone), { grain: 3, dark: 0.6 }));
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.3;
    out.push(paint(tube([[Math.cos(a) * 0.82, 0.08, Math.sin(a) * 0.82], [Math.cos(a) * 0.4, 0.3, Math.sin(a) * 0.4], [Math.cos(a + 0.5) * 0.08, 0.62, Math.sin(a + 0.5) * 0.08]], 0.13, 0.1, { seg: 7 }), c.wood[2], WOOD));
  }
  return out;
}

export function buildVillage(theme, material, { lite = false, ink = null } = {}) {
  const rnd = rng(7);
  const group = new THREE.Group();
  const add = (geo, { cast = true, receive = true } = {}) => {
    const m = new THREE.Mesh(geo, material);
    m.castShadow = cast;
    m.receiveShadow = receive;
    if (ink && cast) m.add(new THREE.Mesh(geo, ink));
    group.add(m);
    return m;
  };
  add(ground(theme, rnd), { cast: false });
  add(merge(cobbles(theme, rnd)), { cast: false });
  add(merge([...logs(theme, rnd), ...props(theme, rnd)]));

  // 房子圍著廣場，靠村口那側留空
  const kinds = [cottage(theme, 0), roundHouse(theme, 3), cottage(theme, 6), roundHouse(theme, 2, 1.45), cottage(theme, 14)];
  const spots = [[0.35, 0], [0.72, 1], [1.12, 2], [1.57, 3], [2.0, 4], [2.4, 1], [2.8, 0]];
  const smoke = [];
  spots.forEach(([a, k], i) => {
    const r = 11.6 + (i % 2) * 1.4 + (k === 3 ? 1.6 : 0);
    const x = Math.cos(a) * r * 1.02;
    const z = -Math.sin(a) * r;
    const m = add(kinds[k]);
    m.position.set(x, groundHeight(x, z) - 0.05, z);
    m.rotation.y = Math.atan2(-x, -z) + rnd.range(-0.18, 0.18);
    m.scale.setScalar(rnd.range(1.02, 1.16));
    if (k % 2 === 0) smoke.push(m.localToWorld(new THREE.Vector3(0.8, 4.6, -0.6)));
  });
  // 屋簷之間的燈串，繞過廣場後方
  const eaves = [[9.6, 3.9, -4.6], [6.3, 4.6, -8.4], [0.2, 4.0, -9.3], [-6.3, 4.6, -8.4], [-9.6, 3.9, -4.6]];
  add(merge(eaves.slice(1).flatMap((p, i) => lightString(theme, eaves[i], p, 0.75))), { cast: false, receive: false });
  // 村口兩側
  for (const [x, z, k, s] of [[8.2, 14.2, 1, 0.95], [-8.4, 14.6, 4, 0.95]]) {
    const m = add(kinds[k]);
    m.position.set(x, groundHeight(x, z) - 0.05, z);
    m.rotation.y = Math.atan2(-x, 2 - z) * 0.9 ;
    m.scale.setScalar(s);
  }

  const flora = [tree(theme, 0, lite), tree(theme, 1, lite), tree(theme, 2, lite), pine(theme, 0), pine(theme, 1)];
  const spotsT = flora.map(() => []);
  let guard = 0;
  let n = 0;
  while (n < (lite ? 34 : 74) && guard++ < 900) {
    const a = rnd() * TAU;
    const r = rnd.range(15.5, 38);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (z > 0 && Math.abs(x - pathX(z)) < (z > 17 ? 8.5 : 4.2)) continue;
    if (Math.hypot(Math.abs(x) - 8.3, z - 14.4) < 4) continue;
    spotsT[Math.floor(rnd() * flora.length)].push([x, z, rnd.range(0.85, 1.6), rnd() * TAU]);
    n++;
  }
  const o = new THREE.Object3D();
  flora.forEach((g, i) => {
    const im = new THREE.InstancedMesh(g, material, spotsT[i].length);
    spotsT[i].forEach(([x, z, s, ry], j) => {
      o.position.set(x, groundHeight(x, z) - 0.1, z);
      o.rotation.set(0, ry, 0);
      o.scale.set(s, s * (0.95 + (j % 3) * 0.08), s);
      o.updateMatrix();
      im.setMatrixAt(j, o.matrix);
    });
    im.castShadow = !lite;
    im.receiveShadow = true;
    im.computeBoundingSphere();
    group.add(im);
    if (ink && !lite) {
      const line = new THREE.InstancedMesh(g, ink, im.count);
      line.instanceMatrix = im.instanceMatrix;
      line.boundingSphere = im.boundingSphere;
      group.add(line);
    }
  });

  // 路燈
  const lamp = lampPost(theme);
  for (const [x, z, ry] of [[2.6, 8.6, 2.8], [-2.9, 12.6, 0.2], [6.9, -1.0, 2.9], [-6.9, -1.2, 0.2]]) {
    const m = add(lamp);
    m.position.set(x, groundHeight(x, z), z);
    m.rotation.y = ry;
  }

  // 草叢與花
  const blade = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    blade.push(paint(tube([[0, 0, 0], [Math.cos(a) * 0.05, 0.16, Math.sin(a) * 0.05], [Math.cos(a) * 0.17, 0.3 + (i % 2) * 0.07, Math.sin(a) * 0.17]], 0.045, 0.008, { seg: 4, rad: 4 }), theme.colors.grass[0], { top: theme.colors.grass[2], dark: 0.85, sway: 0.5 }));
  }
  const flowerGeo = (col) => merge([
    paint(tube([[0, 0, 0], [0.02, 0.14, 0], [0, 0.28, 0]], 0.018, 0.014, { seg: 4, rad: 4 }), theme.colors.grass[0], { sway: 0.3 }),
    ...[0, 1, 2, 3, 4].map((i) => paint(ball(0.06, { detail: 1 }).scale(1, 0.5, 1).translate(Math.cos((i / 5) * TAU) * 0.075, 0.3, Math.sin((i / 5) * TAU) * 0.075), col, { dark: 0.9 })),
    paint(ball(0.045, { detail: 1 }).translate(0, 0.32, 0), '#ffd45e', { dark: 0.9 }),
  ]);
  const scatter = (geo, count, rmin, rmax, smin, smax) => {
    const im = new THREE.InstancedMesh(geo, material, count);
    let i = 0;
    while (i < count) {
      const a = rnd() * TAU;
      const r = rnd.range(rmin, rmax);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (z > 3 && Math.abs(x - pathX(z)) < 1.9) continue;
      o.position.set(x, groundHeight(x, z) - 0.02, z);
      o.rotation.set(0, rnd() * TAU, 0);
      o.scale.setScalar(rnd.range(smin, smax));
      o.updateMatrix();
      im.setMatrixAt(i++, o.matrix);
    }
    im.receiveShadow = true;
    im.computeBoundingSphere();
    group.add(im);
  };
  scatter(merge(blade), lite ? 300 : 950, 7.2, 24, 0.8, 1.9);
  for (const col of theme.colors.flower) scatter(flowerGeo(col), lite ? 26 : 48, 7.6, 20, 0.9, 1.6);

  // 遠山
  const hills = [];
  for (let i = 0; i < 13; i++) {
    const a = (i / 13) * TAU + rnd.range(-0.1, 0.1);
    const r = rnd.range(50, 60);
    hills.push(paint(place(ball(1, { detail: 3, lump: 0.06, seed: i }), [Math.cos(a) * r, -3, Math.sin(a) * r], [0, a, 0], [rnd.range(9, 13), rnd.range(8, 16), rnd.range(11, 18)]), theme.colors.hill[i % 2], { top: theme.colors.grass[1], dark: 0.8 }));
  }
  add(merge(hills), { cast: false, receive: false });

  return { group, smoke };
}
