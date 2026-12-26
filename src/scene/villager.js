// 圓滾滾的村民：大頭、斗篷、會眨眼、會睡覺、說話時嘴巴會動。
// 揭曉前每個人只有座位顏色與帽子不同，看不出身分。
import * as THREE from 'three';
import { puff, ball, turn, tube, place, paint, merge } from './shapes.js';

const HATS = ['hood', 'straw', 'beanie', 'curls', 'wizard', 'bun', 'cap', 'flower', 'long', 'nightcap', 'leaf', 'spiky'];
const HAIR = ['#5a3626', '#2f2430', '#c9803a', '#8a4a2c', '#e8c37a', '#6a4a6e'];
const dark = (c, k) => new THREE.Color(c).multiplyScalar(k);
const light = (c, k) => new THREE.Color(c).lerp(new THREE.Color('#fff'), k);

function hatParts(kind, color, hair) {
  const out = [];
  const add = (g, c, o) => out.push(paint(g, c, o));
  const hairCap = () => add(turn([[0.44, -0.02], [0.47, 0.16], [0.4, 0.36], [0.2, 0.5], [0.001, 0.53]], { seg: 22 }).rotateX(-0.22).translate(0, 0.02, -0.03), hair, { dark: 0.72 });
  const fringe = () => {
    for (const [x, r, y] of [[-0.24, 0.15, 0.27], [-0.06, 0.16, 0.33], [0.13, 0.17, 0.31], [0.29, 0.13, 0.22]]) add(ball(r, { detail: 2, sy: 0.62, sz: 0.55 }).translate(x, y, 0.33 - Math.abs(x) * 0.35), hair, { dark: 0.8 });
  };
  switch (kind) {
    case 'hood':
      add(turn([[0.47, -0.28], [0.54, -0.02], [0.5, 0.28], [0.27, 0.55], [0.06, 0.78], [0.001, 0.82]], { seg: 24, bend: -0.06 }).rotateX(-0.34).translate(0, 0.02, -0.12), color, { dark: 0.74 });
      fringe();
      break;
    case 'straw':
      hairCap(); fringe();
      add(turn([[0.001, 0.2], [0.78, 0.14], [0.8, 0.19], [0.4, 0.27], [0.37, 0.5], [0.001, 0.58]], { seg: 28, rings: 26 }).rotateX(-0.12).translate(0, 0.12, -0.04), '#e9c06c', { grain: 1, dark: 0.75 });
      add(turn([[0.39, 0.26], [0.43, 0.31], [0.39, 0.37]], { seg: 24, rings: 6 }).rotateX(-0.12).translate(0, 0.12, -0.04), color);
      break;
    case 'beanie':
      hairCap(); fringe();
      add(turn([[0.47, 0.14], [0.5, 0.24], [0.42, 0.46], [0.2, 0.62], [0.001, 0.66]], { seg: 24 }).rotateX(-0.15), color, { grain: 1, dark: 0.76 });
      add(turn([[0.45, 0.1], [0.53, 0.17], [0.46, 0.25]], { seg: 24, rings: 8 }).rotateX(-0.15), light(color, 0.45));
      add(ball(0.14, { lump: 0.12 }).translate(0, 0.72, -0.1), light(color, 0.55));
      break;
    case 'curls':
      hairCap();
      for (let i = 0; i < 17; i++) {
        const a = i * 2.4; const h = 0.12 + (i / 17) * 0.42; const r = Math.sqrt(Math.max(0, 0.23 - (h - 0.08) ** 2 * 0.8));
        const z = Math.sin(a) * r;
        if (z > 0.22 && h < 0.24) continue;
        add(ball(0.16, { detail: 1 }).translate(Math.cos(a) * r, h, z - 0.03), hair, { dark: 0.78 });
      }
      break;
    case 'wizard':
      hairCap(); fringe();
      add(turn([[0.001, 0.2], [0.74, 0.16], [0.75, 0.21], [0.42, 0.29], [0.28, 0.6], [0.11, 0.98], [0.001, 1.14]], { seg: 26, rings: 30, bend: 0.22 }).rotateX(-0.14).translate(0, 0.08, -0.03), color, { dark: 0.72 });
      add(turn([[0.41, 0.27], [0.45, 0.33], [0.38, 0.39]], { seg: 22, rings: 6 }).rotateX(-0.14).translate(0.01, 0.09, -0.03), '#ffd27a');
      break;
    case 'bun':
      hairCap(); fringe();
      add(ball(0.22, { lump: 0.05 }).translate(0, 0.62, -0.12), hair);
      add(turn([[0.12, 0], [0.18, 0.04], [0.12, 0.09]], { seg: 16, rings: 6 }).translate(0, 0.46, -0.1), color);
      break;
    case 'cap':
      hairCap(); fringe();
      add(ball(0.52, { detail: 3, sy: 0.5 }).translate(0.04, 0.4, -0.06), color, { dark: 0.76 });
      add(ball(0.3, { detail: 2, sy: 0.22, sz: 0.8 }).rotateX(0.2).translate(0, 0.3, 0.42), dark(color, 0.8));
      add(ball(0.06, { detail: 1 }).translate(0.04, 0.66, -0.06), light(color, 0.4));
      break;
    case 'flower':
      hairCap(); fringe();
      for (const s of [-1, 1]) add(ball(0.2, { lump: 0.04 }).scale(1, 1.25, 1).translate(s * 0.5, 0.02, -0.1), hair);
      for (let i = 0; i < 7; i++) { const a = Math.PI * (0.02 + (i / 6) * 0.96); add(ball(0.095, { detail: 1 }).translate(Math.cos(a) * 0.45, 0.32 + Math.sin(a) * 0.16, Math.sin(a) * 0.16), i % 2 ? '#fff6e4' : color, { dark: 0.88 }); }
      break;
    case 'long':
      add(turn([[0.4, -0.75], [0.52, -0.4], [0.53, 0], [0.46, 0.3], [0.2, 0.52], [0.001, 0.55]], { seg: 24 }).scale(1, 1, 0.72).translate(0, 0, -0.17), hair, { dark: 0.72 });
      fringe();
      add(ball(0.1, { detail: 1 }).scale(1.5, 0.8, 0.6).translate(0.34, 0.36, 0.2), color); add(ball(0.055, { detail: 1 }).translate(0.34, 0.36, 0.27), light(color, 0.5));
      break;
    case 'nightcap':
      hairCap(); fringe();
      add(tube([[0, 0.2, -0.05], [0.02, 0.55, -0.08], [0.3, 0.75, -0.12], [0.6, 0.5, -0.05], [0.66, 0.2, 0]], 0.5, 0.07, { seg: 22, rad: 16 }), color, { dark: 0.78 });
      add(turn([[0.44, 0.1], [0.53, 0.18], [0.45, 0.27]], { seg: 24, rings: 8 }).rotateX(-0.12), '#fff6e4');
      add(ball(0.12, { lump: 0.1 }).translate(0.67, 0.1, 0.02), '#fff6e4');
      break;
    case 'leaf':
      add(ball(0.53, { detail: 3, sy: 0.86, lump: 0.05 }).translate(0, 0.15, -0.09), '#6fae55', { dark: 0.7 });
      for (const [x, r] of [[-0.7, 0.5], [0.05, 0.1], [0.7, -0.4]]) add(ball(0.2, { detail: 2 }).scale(0.55, 1.2, 0.28).translate(0, 0.2, 0).rotateZ(x).translate(0, 0.52, -0.05), '#8bcb5e');
      fringe();
      break;
    default:
      hairCap();
      for (let i = 0; i < 9; i++) { const a = -1.3 + (i / 8) * 2.6; add(turn([[0.14, 0], [0.09, 0.18], [0.001, 0.36]], { seg: 10, rings: 6 }).translate(0, 0.36, 0).rotateZ(-a).translate(0, 0.08, i % 2 ? -0.16 : 0.08), hair); }
      add(turn([[0.45, 0.12], [0.5, 0.18], [0.46, 0.25]], { seg: 24, rings: 6 }).rotateX(-0.2), color);
  }
  return out;
}

const cache = new Map();
function parts(theme, seat) {
  const key = theme.id + seat;
  if (cache.has(key)) return cache.get(key);
  const color = theme.players[seat % 12];
  const skin = theme.skin[(seat * 5) % theme.skin.length];
  const hair = HAIR[(seat * 5 + 1) % HAIR.length];
  const kind = HATS[seat % 12];
  const body = merge([
    paint(turn([[0.001, 0.03], [0.42, 0.05], [0.5, 0.16], [0.43, 0.42], [0.31, 0.72], [0.2, 0.9], [0.001, 0.94]], { seg: 26, lobes: 6, lobeAmp: 0.05 }), color, { top: light(color, 0.12), dark: 0.6 }),
    paint(turn([[0.2, 0.72], [0.36, 0.78], [0.33, 0.88], [0.18, 0.94]], { seg: 22, rings: 10, lobes: 5, lobeAmp: 0.08 }), light(color, 0.42), { dark: 0.82 }),
    paint(ball(0.075).translate(0, 0.79, 0.34), '#ffd27a', { dark: 0.9 }),
    paint(puff(0.24, 0.16, 0.36, { r: 0.5 }).translate(-0.17, 0, 0.18), dark(hair, 0.8)),
    paint(puff(0.24, 0.16, 0.36, { r: 0.5 }).translate(0.17, 0, 0.18), dark(hair, 0.8)),
  ]);
  const head = merge([
    paint(ball(0.47, { detail: 3, sy: 0.92, sz: 0.94 }), skin, { dark: 0.84 }),
    paint(ball(0.1).scale(0.6, 1, 0.9).translate(-0.47, -0.03, 0), skin, { dark: 0.85 }),
    paint(ball(0.1).scale(0.6, 1, 0.9).translate(0.47, -0.03, 0), skin, { dark: 0.85 }),
    paint(ball(0.062, { detail: 2 }).translate(0, -0.065, 0.455), new THREE.Color(skin).lerp(new THREE.Color('#e8674f'), 0.28), { dark: 0.9 }),
    ...[-1, 1].map((s) => paint(ball(0.085, { detail: 2 }).scale(1.1, 0.68, 0.3).rotateY(s * 0.62).translate(s * 0.27, -0.12, 0.345), new THREE.Color(skin).lerp(new THREE.Color('#ff6f61'), 0.42), { dark: 0.95 })),
    ...[-1, 1].map((s) => paint(tube([[s * 0.09, 0.19, 0.42], [s * 0.17, 0.225, 0.405], [s * 0.245, 0.195, 0.37]], 0.022, 0.018, { seg: 6, rad: 6 }), dark(hair, 0.75))),
    ...hatParts(kind, color, hair),
  ]);
  const arm = merge([
    paint(tube([[0, 0, 0], [0.09, -0.15, 0.05], [0.12, -0.32, 0.14]], 0.12, 0.13, { seg: 10, rad: 10 }), dark(color, 0.92), { dark: 0.85 }),
    paint(ball(0.095).translate(0.12, -0.38, 0.17), skin, { dark: 0.9 }),
  ]);
  const out = { body, head, arm, color, skin };
  cache.set(key, out);
  return out;
}

let faceGeo;
function faces() {
  if (faceGeo) return faceGeo;
  const eye = (s) => [
    paint(ball(0.078, { detail: 2 }).scale(0.86, 1.18, 0.45).translate(s * 0.165, 0, 0), '#2a1d33', { dark: 1 }),
    paint(ball(0.026, { detail: 1 }).translate(s * 0.165 + 0.024, 0.038, 0.03), '#ffffff', { glow: 0.7 }),
    paint(ball(0.013, { detail: 1 }).translate(s * 0.165 - 0.022, -0.032, 0.03), '#ffffff', { glow: 0.7 }),
  ];
  const lid = (s) => paint(tube([[s * 0.165 - 0.075, 0.012, -0.012], [s * 0.165, -0.032, 0.01], [s * 0.165 + 0.075, 0.012, -0.012]], 0.018, 0.018, { seg: 8, rad: 6 }), '#2a1d33');
  faceGeo = {
    open: merge([...eye(-1), ...eye(1)]),
    shut: merge([lid(-1), lid(1)]),
    mouth: paint(ball(0.06, { detail: 2 }).scale(1.05, 0.8, 0.35), '#7a2b33', { dark: 0.9 }),
    ears: merge([-1, 1].flatMap((s) => [
      paint(turn([[0.17, 0], [0.15, 0.2], [0.001, 0.46]], { seg: 14, rings: 10 }).scale(1, 1, 0.5).rotateZ(-s * 0.32).translate(s * 0.3, 0.36, -0.02), '#6c6478', { dark: 0.75 }),
      paint(turn([[0.1, 0], [0.085, 0.14], [0.001, 0.32]], { seg: 12, rings: 8 }).scale(1, 1, 0.4).rotateZ(-s * 0.32).translate(s * 0.3, 0.39, 0.055), '#f0a59a'),
    ]).concat([
      paint(ball(0.18, { detail: 3 }).scale(1.1, 0.78, 1).translate(0, -0.12, 0.42), '#d9d2dd', { dark: 0.82 }),
      paint(ball(0.068, { detail: 2 }).scale(1.2, 0.9, 0.9).translate(0, -0.04, 0.6), '#2a1d33'),
      ...[-1, 1].map((s) => paint(turn([[0.028, 0], [0.001, 0.085]], { seg: 8, rings: 3 }).rotateX(Math.PI).translate(s * 0.075, -0.2, 0.52), '#ffffff', { dark: 1 })),
    ])),
    tail: paint(tube([[0, 0.35, -0.38], [0.1, 0.4, -0.7], [0.28, 0.68, -0.85], [0.3, 0.92, -0.78]], 0.09, 0.2, { seg: 14, rad: 10 }), '#6c6478', { dark: 0.75, top: '#d9d2dd' }),
  };
  return faceGeo;
}

export function createVillager(theme, makeMaterial, seat) {
  const p = parts(theme, seat);
  const f = faces();
  const mat = makeMaterial();
  const root = new THREE.Group();
  const bodyG = new THREE.Group();
  root.add(bodyG);
  const mesh = (g, parent, cast = true) => {
    const m = new THREE.Mesh(g, mat);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  mesh(p.body, bodyG);
  const headG = new THREE.Group();
  headG.position.y = 1.24;
  bodyG.add(headG);
  mesh(p.head, headG);
  const open = mesh(f.open, headG, false);
  const shut = mesh(f.shut, headG, false);
  open.position.set(0, 0.035, 0.428);
  shut.position.set(0, 0.02, 0.44);
  open.rotation.x = shut.rotation.x = -0.05;
  const mouth = mesh(f.mouth, headG, false);
  mouth.position.set(0, -0.2, 0.405);
  const armR = new THREE.Group();
  const armL = new THREE.Group();
  mesh(p.arm, armR);
  mesh(p.arm, armL);
  armR.position.set(0.23, 0.78, 0.04);
  armL.position.set(-0.23, 0.78, 0.04);
  armL.scale.x = -1;
  bodyG.add(armR, armL);

  const s = { sleep: 0, talk: 0, pop: 0, join: 0, walk: 0, raise: 0, out: 0, blink: 1 + seat * 0.6 };
  const goal = { sleep: 0, talk: 0, pop: 0, raise: 0, out: 0 };
  let special = null;
  let look = null;

  return {
    root, color: p.color, state: s, goal,
    lookAt(v) { look = v; },
    setRole(roleId, team) {
      if (special) { special.forEach((m) => m.parent.remove(m)); special = null; }
      bodyG.visible = true;
      if (!roleId) return;
      const model = theme.buildRole?.(roleId);
      if (model) {
        bodyG.visible = false;
        root.add(model);
        special = [model];
      } else if (team === 'wolf') {
        special = [mesh(f.ears, headG), mesh(f.tail, bodyG)];
      }
    },
    update(t, dt) {
      for (const k in goal) s[k] += (goal[k] - s[k]) * Math.min(1, dt * (k === 'talk' ? 16 : 5));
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
      // 出局：往後躺
      bodyG.rotation.x = -s.out * 1.35 + s.walk * 0.1;
      bodyG.position.z = -s.out * 0.2;
      let ry = Math.sin(t * 0.5 + o * 2) * 0.22;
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
      open.visible = !closed;
      shut.visible = closed;
      const m = 0.45 + s.talk * (0.9 + 0.7 * Math.sin(t * 21 + o));
      mouth.scale.set(1 - s.talk * 0.15, Math.max(0.28, m), 1);
      armR.rotation.z = 0.15 + Math.sin(t * 1.6 + o) * 0.05 + s.raise * 2.1 + s.talk * 0.35;
      armR.rotation.x = -s.raise * 0.5 + Math.sin(t * 9) * 0.5 * s.walk - s.talk * 0.5 * (0.5 + 0.5 * Math.sin(t * 5));
      armL.rotation.z = -0.15 - Math.sin(t * 1.6 + o + 1) * 0.05;
      armL.rotation.x = -Math.sin(t * 9) * 0.5 * s.walk;
      mat.userData.uPop.value = s.pop;
    },
    dispose() { mat.dispose(); root.removeFromParent(); },
  };
}
