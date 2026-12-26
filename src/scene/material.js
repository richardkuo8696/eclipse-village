// 全場景共用的動漫材質：分明的明暗、俐落的邊緣光、頭髮光環、墨線、窗戶發光、枝葉擺動。
// aux.x：0 素面 1 木紋 2 灰泥 3 石頭 4 平塗（眼睛） 5 頭髮 6 皮膚
import * as THREE from 'three';

export const shared = {
  uTime: { value: 0 },
  uGlow: { value: 1 },
  uRim: { value: 0.4 },
  uRimColor: { value: new THREE.Color('#ffffff') },
  uMottle: { value: 0.1 },
  uFlat: { value: 1 },
};

let ramp;
/** cuts：[開始位置, 亮度]。soft 越小，明暗交界越俐落 */
function rampTexture({ cuts, soft }) {
  const n = 256;
  const d = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    let v = cuts[0][1];
    for (let k = 1; k < cuts.length; k++) v += (cuts[k][1] - cuts[k - 1][1]) * THREE.MathUtils.smoothstep(t, cuts[k][0] - soft, cuts[k][0] + soft);
    d.fill(Math.round(255 * v), i * 4, i * 4 + 4);
  }
  const t = new THREE.DataTexture(d, n, 1);
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

const SWAY = `float ev_s = aux.z * sin(uTime * 1.4 + ev_w.x * 0.7 + ev_w.z * 0.9);
        transformed.x += ev_s * 0.09; transformed.z += ev_s * 0.05;`;
const WORLD = `vec4 ev_w = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          ev_w = instanceMatrix * ev_w;
        #endif
        ev_w = modelMatrix * ev_w;`;

/** 墨線：把背面沿法線推出去一點。粗細隨距離調整，遠近看起來一致 */
export function inkMaterial(theme, scale = 1) {
  const m = new THREE.MeshBasicMaterial({ color: theme.material.ink, side: THREE.BackSide });
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = shared.uTime;
    s.uniforms.uInk = { value: theme.material.outline * scale };
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aux; uniform float uTime, uInk;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        ${WORLD}
        float ev_d = distance(ev_w.xyz, cameraPosition);
        ${SWAY}
        transformed += normalize(normal) * uInk * clamp(ev_d, 2., 26.) * (1. - step(3.5, aux.x) * step(aux.x, 4.5));`);
  };
  m.customProgramCacheKey = () => 'ev-ink' + scale;
  return m;
}

/** 給 map 就是角色模型用的（顏色來自貼圖），不給就是頂點上色的村莊零件 */
export function clayMaterial(theme, model = null) {
  shared.uRim.value = theme.material.rim;
  shared.uMottle.value = theme.material.mottle;
  const m = new THREE.MeshToonMaterial({ vertexColors: !model, gradientMap: (ramp ??= rampTexture(theme.material)), ...model });
  // 個別物件的高亮（被選中、正在說話）
  m.userData.uPop = { value: 0 };
  m.userData.uDead = { value: 0 }; // 出局後失去顏色
  m.userData.uPopColor = { value: new THREE.Color(theme.accent) };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared, { uPop: m.userData.uPop, uDead: m.userData.uDead, uPopColor: m.userData.uPopColor });
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 aux; varying vec3 vAux; varying vec3 vWp; uniform float uTime;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vAux = aux;
        ${WORLD}
        vWp = ev_w.xyz;
        ${SWAY}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vAux; varying vec3 vWp;
        uniform float uGlow, uRim, uMottle, uPop, uFlat, uDead; uniform vec3 uRimColor, uPopColor;
        float ev_h(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float ev_n(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
          return mix(mix(mix(ev_h(i),ev_h(i+vec3(1,0,0)),f.x),mix(ev_h(i+vec3(0,1,0)),ev_h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(ev_h(i+vec3(0,0,1)),ev_h(i+vec3(1,0,1)),f.x),mix(ev_h(i+vec3(0,1,1)),ev_h(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 ev_p = vAux.x > .5 && vAux.x < 1.5 ? vWp * vec3(9., 1.3, 9.) : vWp * (vAux.x > 1.5 ? 3.6 : 2.0);
        float ev_m = ev_n(ev_p) * .65 + ev_n(ev_p * 2.7) * .35 - .5;
        diffuseColor.rgb *= 1. + ev_m * uMottle * (vAux.x > 3.5 ? 0. : vAux.x > .5 ? 2.2 : 1.);`)
      .replace('#include <opaque_fragment>', `
        float ev_f = smoothstep(.62, .68, 1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.));
        if (vAux.x > 4.5 && vAux.x < 5.5) {
          float ev_z = sin(vWp.x * 34. + vWp.z * 27.) * .035;
          float ev_r = smoothstep(.50, .53, normal.y + ev_z) * (1. - smoothstep(.66, .69, normal.y - ev_z));
          outgoingLight += diffuseColor.rgb * ev_r * .55 + uRimColor * ev_r * .1;
        }
        outgoingLight += uRimColor * ev_f * uRim * (.45 + .55 * normal.y) * (diffuseColor.rgb * .7 + .3);
        outgoingLight += uPopColor * uPop * (.12 + ev_f * .7);
        // 皮膚只留淡淡的暖色陰影，臉才乾淨
        if (vAux.x > 5.5) outgoingLight = mix(outgoingLight, diffuseColor.rgb * vec3(1.0, .95, .94) * uFlat * 1.04, .68);
        if (vAux.x > 3.5 && vAux.x < 4.5) outgoingLight = diffuseColor.rgb * uFlat;
        outgoingLight = mix(outgoingLight, diffuseColor.rgb * (.35 + 1.25 * uGlow), vAux.y);
        outgoingLight = mix(outgoingLight, vec3(dot(outgoingLight, vec3(.3, .59, .11))) * vec3(.62, .68, .9), uDead);
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'ev-clay';
  return m;
}
