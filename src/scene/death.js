// 被殺掉的動作：蓄力、命中、跪下、倒地。只算姿勢與特效，不知道規則。
// 每一格是 [秒, { 姿勢 }]，沒寫到的欄位沿用上一格。
import * as THREE from 'three';
import { KILL } from '../shared/reveal.js';

const { hit, knee, ground } = KILL;
const SHIN = 0.52; // 跪下時身體降低的高度
const ZERO = {
  back: 0, lift: 0, drop: 0, tilt: 0, yaw: 0, roll: 0, spine: 0, head: 0, headZ: 0,
  armR: 0, armL: 0, outR: 0, outL: 0, elbow: 0, thighR: 0, thighL: 0, shin: 0, shake: 0,
};

/** 往前跪倒：跪下、撲倒、手臂甩出去、彈一下 */
const COLLAPSE = [
  [knee - 0.12, { back: -0.12, drop: 0.4, shin: 1.25, spine: 0.2, head: -0.25, armR: 0.25, armL: 0.2, outR: 0.3, outL: 0.25, shake: 0 }],
  [knee, { drop: SHIN, shin: 1.57, spine: 0.32, head: 0.35 }],
  [knee + 0.18, { yaw: 0.35, spine: 0.24, head: 0.5, tilt: 0.12 }],
  [ground, { yaw: 1, tilt: 1.5, lift: 0.16, shin: 0.25, spine: 0.05, head: -0.1, armR: -2.3, armL: -0.5, outR: 0.45, outL: 0.7, elbow: 0.6, thighL: 0.15 }],
  [ground + 0.12, { lift: 0.24, tilt: 1.44, head: -0.3 }],
  [ground + 0.26, { lift: 0.15, tilt: 1.52, head: 0.05, headZ: 0.5, shin: 0.12 }],
];
/** 往後飛出去：離地、背著地、彈一下 */
const FLUNG = (far, high) => [
  [hit + 0.3, { back: -far * 0.55, lift: high, tilt: -0.75, spine: -0.35, head: 0.5, armR: -1.2, armL: -1.0, outR: 0.8, outL: 0.8, thighR: -0.8, thighL: -0.5, shin: 0.7, shake: 0 }],
  [hit + 0.62, { back: -far, lift: 0.2, tilt: -1.5, yaw: 0.6, spine: -0.1, head: -0.2, armR: -2.0, armL: -1.6, outR: 0.7, outL: 0.9, thighR: -0.5, thighL: -0.2, shin: 0.8 }],
  [hit + 0.8, { lift: 0.36, tilt: -1.4, head: 0.3, thighR: -0.7 }],
  [ground, { back: -far - 0.12, lift: 0.17, tilt: -1.54, head: 0, headZ: 0.55, armR: -0.7, armL: -0.3, outR: 0.75, outL: 0.6, elbow: 0.4, thighR: -0.35, thighL: 0, shin: 0.5 }],
  [ground + 0.35, { headZ: 0.65, shin: 0.3, thighR: -0.2 }],
];

const MOVES = {
  // 抬頭看見巨刃，後退一步，被斬中後跪倒
  vote: [[0, {}], [0.35, { head: -0.45, spine: -0.1 }], [hit - 0.12, { head: -0.5, spine: -0.18, back: -0.15, armR: -1.5, armL: -1.3, outR: 0.3, outL: 0.3, elbow: 1.1 }],
    [hit, {}], [hit + 0.14, { spine: -0.55, head: -0.75, armR: 0.3, armL: 0.4, outR: 1, outL: 0.95, elbow: 0.2, back: -0.3, shake: 1 }], ...COLLAPSE],
  // 回頭、舉手擋，被撲倒在地上
  bite: [[0, {}], [0.45, { head: -0.1, headZ: 0.3, spine: -0.08, shake: 0.25 }], [hit - 0.1, { armR: -1.6, armL: -1.5, outR: 0.15, outL: 0.15, elbow: 1.3, spine: -0.25, back: -0.2 }],
    [hit, { shake: 1 }], ...FLUNG(0.8, 0.45)],
  // 中彈往後飛
  shot: [[0, {}], [0.5, { head: -0.05, armR: -0.9, outR: 0.2, elbow: 0.9 }], [hit - 0.05, { spine: -0.05 }],
    [hit + 0.08, { spine: -0.4, head: 0.35, back: -0.25, armR: -0.8, armL: -0.6, outR: 0.9, outL: 0.9, elbow: 0.1 }], ...FLUNG(1.05, 0.3)],
};

/** 命中瞬間停格，之後放慢一點點 */
const warp = (t) => (t < hit ? t : t < hit + 0.13 ? hit : hit + (t - hit - 0.13) * ((ground - hit) / (ground - hit - 0.13)));

const out = { ...ZERO };
export function deathPose(kind, sec) {
  const keys = MOVES[kind] ?? MOVES.vote;
  const t = sec < ground ? warp(sec) : sec;
  Object.assign(out, ZERO);
  for (let i = 1; i < keys.length; i++) {
    const [a] = keys[i - 1];
    const [b, to] = keys[i];
    if (t <= a) break;
    let k = Math.min(1, (t - a) / (b - a));
    // 命中和倒地要快進快出，其他動作平順
    k = b === ground ? k * k : k * k * (3 - 2 * k);
    for (const key in to) out[key] += (to[key] - out[key]) * k;
  }
  return out;
}
export const DEAD = KILL.end; // 演完後的秒數，直接用它就是躺著的樣子

const TINT = {
  vote: ['#ffffff', '#9fc4ff', '#e0344a'], bite: ['#ff3b4e', '#a3122a', '#ff8a5c'],
  shot: ['#fff0b0', '#ff9a3c', '#e0344a'],
};
const N = 86;

/** 命中噴出的碎光、倒地揚起的塵土、最後升起的靈魂。全部是點，一次一個人，手機也不吃力 */
export function createBurst() {
  const g = new THREE.BufferGeometry();
  const seed = new Float32Array(N * 3).map(() => Math.random());
  g.setAttribute('position', new THREE.BufferAttribute(seed, 3));
  const u = { t: { value: -1 }, px: { value: 1 }, dir: { value: new THREE.Vector3() }, a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, c: { value: new THREE.Color() } };
  const m = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: u,
    vertexShader: `uniform float t, px; uniform vec3 dir, a, b, c; varying vec3 col; varying float al, kind;
      void main(){ float s1 = position.x, s2 = position.y, s3 = position.z; vec3 p = vec3(0.); float size = 0.; al = 0.; kind = 0.;
        float id = float(gl_VertexID); float ang = s1 * 6.283;
        if (id < 52.) { // 命中的碎片
          float q = t - ${hit.toFixed(2)}; float life = .55 + s3 * .6;
          vec3 v = vec3(cos(ang) * (1. + s2 * 2.6), 1.2 + s3 * 3.4, sin(ang) * (1. + s2 * 2.6)) + dir * (1.5 + s2 * 3.);
          p = vec3(0., 1.35, 0.) + v * q * exp(-q * 1.1) + vec3(0., -4.4 * q * q, 0.); p.y = max(p.y, .05);
          al = q > 0. ? smoothstep(life, life * .5, q) : 0.; size = 60. + 130. * s2 * s2; col = s2 < .35 ? a : s2 < .6 ? b : c; kind = 1.;
        } else if (id < 72.) { // 倒地的塵土
          float q = t - ${ground.toFixed(2)}; float r = (1. - exp(-q * 4.)) * (1. + s2 * .9);
          p = vec3(cos(ang) * r, .12 + q * s3 * .6, sin(ang) * r); al = q > 0. ? .42 * smoothstep(1.1, .0, q) : 0.; size = 190. + 260. * s2; col = vec3(.62, .62, .82);
        } else { // 靈魂
          float q = max(0., t - ${ground.toFixed(2)} - .2 - s3 * .35); p = vec3(sin(q * 3. + ang) * .18, .25 + q * 1.9, cos(q * 2.4 + ang) * .18) + dir * .6;
          al = q > 0. ? smoothstep(1.5, .3, q) * .9 : 0.; size = 50. + 90. * s2; col = vec3(.82, .92, 1.);
        }
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = al > 0. ? projectionMatrix * mv : vec4(2., 2., 2., 1.); gl_PointSize = px * size / -mv.z; }`,
    fragmentShader: `varying vec3 col; varying float al, kind; void main(){ vec2 q = gl_PointCoord - .5; float d = length(q);
      float shard = smoothstep(.5, .42, abs(q.x) * 1.9 + abs(q.y)); float soft = smoothstep(.5, .12, d);
      gl_FragColor = vec4(col, (kind > .5 ? shard : soft) * al);
      #include <colorspace_fragment>
    }`,
  }));
  m.frustumCulled = false;
  m.renderOrder = 12;
  m.visible = false;
  let t = -1;
  return {
    mesh: m,
    start(at, dir, kind) {
      t = 0;
      m.position.copy(at);
      u.dir.value.copy(dir);
      const [a, b, c] = TINT[kind] ?? TINT.vote;
      u.a.value.set(a); u.b.value.set(b); u.c.value.set(c);
      m.visible = true;
    },
    update(dt, px) {
      if (t < 0) return;
      t += dt;
      u.t.value = t;
      u.px.value = px;
      if (t > KILL.end + 1.5) { t = -1; m.visible = false; }
    },
  };
}
