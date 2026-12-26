// 角色模型的載入與動作。模型只帶骨架，不帶動畫；站、走、睡、指、說話、出局都在這裡算。
// 骨頭用 VRM humanoid 的名稱。檔案清單在 assets/models/manifest.json：
//   { "avatars": ["avatar-0.glb", ...], "roles": { "werewolf": "role-werewolf.glb" } }
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';

const HEIGHT = 2.2;
const HEAD = 1.08; // 頭放大一點，手機上才看得清楚臉
const BONES = ['hips', 'spine', 'chest', 'neck', 'head', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg'];

/** VRM 檔把骨頭對照表寫在擴充欄位，一般 GLB 直接用節點名稱 */
async function findBones(gltf) {
  const ext = gltf.parser.json.extensions ?? {};
  const out = {};
  const old = ext.VRM?.humanoid?.humanBones;
  const list = old ? old.map((b) => [b.bone, b.node]) : Object.entries(ext.VRMC_vrm?.humanoid?.humanBones ?? {}).map(([k, b]) => [k, b.node]);
  for (const [k, node] of list) if (BONES.includes(k)) out[k] = (await gltf.parser.getDependency('node', node)).name;
  for (const k of BONES) if (!out[k] && gltf.scene.getObjectByName(k)) out[k] = k;
  return { names: out, turned: !!old };
}

export function createModels(theme, { base = './assets/models/', material, ink }) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const cache = new Map();
  const manifest = fetch(`${base}manifest.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null);

  function load(file) {
    if (!cache.has(file)) {
      cache.set(file, loader.loadAsync(base + file).then(async (gltf) => ({ scene: gltf.scene, ...(await findBones(gltf)) }))
        .catch((e) => { console.warn('角色模型載入失敗，改用內建村民', file, e.message); return null; }));
    }
    return cache.get(file);
  }

  return {
    async avatar(seat, color) {
      const list = (await manifest)?.avatars;
      const src = list?.length ? await load(list[seat % list.length]) : null;
      return src && createBody(src, { color, material, ink, seat });
    },
    async role(id, color, seat) {
      const file = (await manifest)?.roles?.[id];
      const src = file ? await load(file) : null;
      return src && createBody(src, { color, material, ink, seat });
    },
    /** 在首頁先載好前幾位玩家的造型 */
    async warm(n) {
      const list = (await manifest)?.avatars ?? [];
      for (const file of list.slice(0, n)) await load(file);
    },
    /** 先載好這局會出現的角色，揭曉時才不會等。整副牌大家都知道，不會洩漏身分 */
    async preload(ids) {
      const roles = (await manifest)?.roles ?? {};
      for (const id of new Set(ids)) if (roles[id]) await load(roles[id]);
    },
  };
}

function createBody(src, { color, material, ink, seat }) {
  const root = new THREE.Group();
  const inner = clone(src.scene);
  root.add(inner);
  if (src.turned) inner.rotation.y = Math.PI; // 舊版 VRM 面向 -Z
  const mats = [];
  const morphs = [];
  const meshes = [];
  const solid = []; // 要畫墨線的部分，去背的臉不畫
  inner.traverse((o) => { if (o.isMesh) meshes.push(o); });
  for (const o of meshes) {
    if (/face/i.test(o.material.name) && !o.geometry.attributes.aux) {
      // 臉只留淡淡的陰影，明暗交界才不會切過五官（6 = 皮膚，見 material.js）
      const n = o.geometry.attributes.position.count;
      o.geometry.setAttribute('aux', new THREE.BufferAttribute(new Float32Array(n * 3).map((_, i) => (i % 3 ? 0 : 6)), 3));
    }
    const list = (Array.isArray(o.material) ? o.material : [o.material]).map((m) => {
      const n = material({ map: m.map, color: /seat/i.test(m.name) ? color : m.color, side: m.side, alphaTest: m.transparent || m.alphaTest ? 0.4 : 0 });
      mats.push(n);
      return n;
    });
    o.material = Array.isArray(o.material) ? list : list[0];
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    if (o.morphTargetDictionary) morphs.push(o);
    if (ink && list.every((m) => !m.alphaTest)) solid.push(o);
  }

  if (src.names.head) inner.getObjectByName(src.names.head)?.scale.setScalar(HEAD);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(inner, true);
  const k = HEIGHT / Math.max(0.1, box.max.y - box.min.y);

  for (const o of solid) {
    // 壓縮過的模型，頂點座標有自己的比例，墨線粗細要換算回來
    const unit = o.isSkinnedMesh ? new THREE.Vector3().setFromMatrixScale(o.skeleton.boneInverses[0]).x : o.getWorldScale(new THREE.Vector3()).x;
    const line = ink(1 / (unit * k));
    mats.push(line);
    const m = o.isSkinnedMesh ? new THREE.SkinnedMesh(o.geometry, line) : new THREE.Mesh(o.geometry, line);
    if (o.isSkinnedMesh) m.bind(o.skeleton, o.bindMatrix);
    m.frustumCulled = false;
    o.add(m);
  }

  // 每根骨頭記下原本的角度。動作一律用「面向 +Z 的人」的座標來描述，再換算回骨頭自己的座標
  const bones = {};
  for (const [name, node] of Object.entries(src.names)) {
    const b = inner.getObjectByName(node);
    if (!b) continue;
    const world = b.getWorldQuaternion(new THREE.Quaternion());
    bones[name] = { b, rest: b.quaternion.clone(), world, inv: world.clone().invert(), y: b.position.y };
  }
  const e = new THREE.Euler();
  const q = new THREE.Quaternion();
  const turn = (name, x, y, z) => {
    const r = bones[name];
    if (!r) return;
    q.setFromEuler(e.set(x, y, z)).premultiply(r.inv).multiply(r.world);
    r.b.quaternion.copy(r.rest).multiply(q);
  };
  // 手臂原本張開多少（T 字或 A 字），算出放下來還差幾度
  const drop = (side) => {
    const a = bones[`${side}UpperArm`]?.b.getWorldPosition(new THREE.Vector3());
    const b = bones[`${side}LowerArm`]?.b.getWorldPosition(new THREE.Vector3());
    return a && b ? 1.15 + Math.atan2(b.y - a.y, Math.abs(b.x - a.x)) : 0;
  };
  const down = { left: drop('left'), right: drop('right') };
  inner.position.y = -box.min.y * k;
  inner.scale.multiplyScalar(k);

  const morph = (names, v) => {
    for (const m of morphs) for (const [key, i] of Object.entries(m.morphTargetDictionary)) if (names.test(key)) m.morphTargetInfluences[i] = v;
  };
  const o = seat * 1.7;
  /** 被殺掉時的骨架，姿勢見 death.js */
  const dying = (d, t) => {
    const jolt = d.shake ? Math.sin(t * 70) * 0.05 * d.shake : 0;
    turn('spine', d.spine + jolt, 0, 0);
    turn('head', d.head - jolt, 0, d.headZ);
    turn('rightUpperArm', d.armR, 0, down.right * (1 - d.outR));
    turn('leftUpperArm', d.armL, 0, -down.left * (1 - d.outL));
    turn('rightLowerArm', 0, d.elbow, 0);
    turn('leftLowerArm', 0, -d.elbow, 0);
    turn('rightUpperLeg', d.thighR, 0, 0);
    turn('leftUpperLeg', d.thighL, 0, 0);
    turn('rightLowerLeg', d.shin, 0, 0);
    turn('leftLowerLeg', d.shin * 0.9, 0, 0);
    morph(/^(blink|.*_blink)$|EYE_Close$/i, d.shut);
    morph(/^(aa|a)$|MTH_A$/i, d.gasp);
  };
  return {
    root, height: HEIGHT,
    update(t, s, look, closed, d) {
      if (d) { dying(d, t); return; }
      const step = Math.sin(t * 9) * s.walk;
      const breathe = Math.sin(t * (s.sleep > 0.5 ? 1.25 : 2) + o) * 0.02;
      turn('spine', breathe + s.sleep * 0.1 + s.walk * 0.06, look * 0.15, 0);
      turn('head', s.sleep * 0.42 - s.talk * 0.08 + breathe, look * 0.75, s.sleep * 0.14 * (seat % 2 ? 1 : -1) + Math.sin(t * 0.7 + o) * 0.03);
      const sway = Math.sin(t * 1.6 + o) * 0.03;
      // 指人時右手往前平舉，說話時小手勢
      turn('rightUpperArm', step * 0.5 - s.talk * 0.25, s.raise * 1.35, (down.right - sway) * (1 - s.raise * 0.92) - s.talk * 0.12);
      turn('leftUpperArm', -step * 0.5, 0, -(down.left + sway));
      turn('rightLowerArm', 0, (0.2 + s.talk * (0.9 + 0.35 * Math.sin(t * 5))) * (1 - s.raise), 0);
      turn('leftLowerArm', 0, -0.2, 0);
      turn('leftUpperLeg', step * 0.55, 0, 0);
      turn('rightUpperLeg', -step * 0.55, 0, 0);
      turn('leftLowerLeg', Math.max(0, -step) * 0.7, 0, 0);
      turn('rightLowerLeg', Math.max(0, step) * 0.7, 0, 0);
      morph(/^(blink|.*_blink)$|EYE_Close$/i, closed ? 1 : 0);
      morph(/^(aa|a)$|MTH_A$/i, s.talk * (0.45 + 0.4 * Math.sin(t * 21 + o)));
    },
    setDead(v) { for (const m of mats) if (m.userData.uDead) m.userData.uDead.value = v; },
    setPop(v) { for (const m of mats) if (m.userData.uPop) m.userData.uPop.value = v; },
    dispose() { mats.forEach((m) => m.dispose()); root.removeFromParent(); },
  };
}
