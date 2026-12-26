// 圓潤造型的工具：所有物件都由柔軟、微微歪斜的曲面組成，最後合併成一個 mesh。
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function rng(seed = 1) {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.range = (a, b) => a + (b - a) * next();
  next.pick = (arr) => arr[Math.floor(next() * arr.length)];
  return next;
}

const wob = (x, y, z) =>
  Math.sin(x * 2.3 + y * 1.7) * 0.5 + Math.sin(y * 2.9 - z * 2.1 + 1.3) * 0.3 + Math.sin(z * 3.1 + x * 1.1 + 4.2) * 0.2;

/** 移動每個頂點後重新計算平滑法線 */
export function deform(geo, fn) {
  const p = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    fn(v);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function weld(geo) {
  geo.deleteAttribute('uv');
  geo.deleteAttribute('normal');
  const g = mergeVertices(geo, 1e-4);
  g.computeVertexNormals();
  return g;
}

/** 像枕頭一樣的圓角盒子，底部在 y=0 */
export function puff(w, h, d, { r = 0.3, seg = 2, taper = 0, wobble = 0.03, bend = 0 } = {}) {
  const radius = Math.min(w, h, d) * 0.5 * Math.min(1, r * 2);
  const g = weld(new RoundedBoxGeometry(w, h, d, seg, radius));
  return deform(g, (v) => {
    const t = v.y / h + 0.5;
    const s = 1 + taper * (t - 0.5);
    v.x *= s;
    v.z *= s;
    v.x += bend * t * t;
    const k = wob(v.x, v.y, v.z) * wobble;
    v.x += k;
    v.z += k * 0.8;
    v.y += h / 2;
  });
}

export function ball(r, { sx = 1, sy = 1, sz = 1, detail = 2, lump = 0, seed = 0 } = {}) {
  const g = weld(new THREE.IcosahedronGeometry(r, detail));
  return deform(g, (v) => {
    if (lump) v.multiplyScalar(1 + lump * wob(v.x / r * 1.6 + seed, v.y / r * 1.6, v.z / r * 1.6 - seed));
    v.set(v.x * sx, v.y * sy, v.z * sz);
  });
}

/** 以 [半徑, 高度] 控制點旋轉出平滑曲面 */
export function turn(points, { seg = 16, rings = 11, bend = 0, lobes = 0, lobeAmp = 0 } = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
  const pts = curve.getPoints(rings).map((p) => new THREE.Vector2(Math.max(p.x, 0.0001), p.y));
  const g = weld(new THREE.LatheGeometry(pts, seg));
  const h = points[points.length - 1][1] || 1;
  return deform(g, (v) => {
    if (lobes) {
      const a = Math.atan2(v.z, v.x);
      const k = 1 + Math.cos(a * lobes) * lobeAmp * Math.max(0, 1 - v.y / h);
      v.x *= k;
      v.z *= k;
    }
    const t = v.y / h;
    v.x += bend * t * t;
  });
}

/** 沿曲線的圓管，兩端收圓 */
export function tube(points, r0, r1 = r0, { seg = 10, rad = 7 } = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const g = new THREE.TubeGeometry(curve, seg, 1, rad, false);
  const p = g.attributes.position;
  const c = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    curve.getPointAt(t, c);
    const cap = Math.sqrt(Math.max(0.0004, 1 - Math.pow(Math.abs(t * 2 - 1), 10)));
    const r = (r0 + (r1 - r0) * t) * cap;
    for (let j = 0; j <= rad; j++) {
      const k = i * (rad + 1) + j;
      v.fromBufferAttribute(p, k).sub(c).multiplyScalar(r).add(c);
      p.setXYZ(k, v.x, v.y, v.z);
    }
  }
  return weld(g);
}

const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const E = new THREE.Euler();

export function place(geo, [x = 0, y = 0, z = 0] = [], [rx = 0, ry = 0, rz = 0] = [], s = 1) {
  const sc = Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s);
  M.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), sc);
  return geo.applyMatrix4(M);
}

/**
 * 上色並寫入材質資訊。aux = (紋理種類, 自發光, 隨風擺動)
 * 紋理種類：0 素面 1 木紋 2 灰泥 3 石頭
 */
export function paint(geo, color, { top = null, dark = 0.72, grain = 0, glow = 0, sway = 0, jitter = 0, rnd = Math.random } = {}) {
  geo.computeBoundingBox();
  const { min, max } = geo.boundingBox;
  const n = geo.attributes.position.count;
  const col = new Float32Array(n * 3);
  const aux = new Float32Array(n * 3);
  const a = new THREE.Color(color);
  if (jitter) a.offsetHSL((rnd() - 0.5) * jitter * 0.3, 0, (rnd() - 0.5) * jitter);
  const b = top ? new THREE.Color(top) : a.clone();
  const c = new THREE.Color();
  const span = Math.max(1e-4, max.y - min.y);
  for (let i = 0; i < n; i++) {
    const t = (geo.attributes.position.getY(i) - min.y) / span;
    c.lerpColors(a, b, t);
    const k = glow ? 1 : dark + (1 - dark) * Math.min(1, t * 1.6);
    col.set([c.r * k, c.g * k, c.b * k], i * 3);
    aux.set([grain, glow, sway * t], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aux', new THREE.BufferAttribute(aux, 3));
  return geo;
}

export function merge(list) {
  const g = mergeGeometries(list.map((x) => (x.index ? x : mergeVertices(x))), false);
  g.computeBoundingSphere();
  return g;
}
