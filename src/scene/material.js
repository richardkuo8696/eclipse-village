// 全場景共用的柔軟黏土質感材質：漸層明暗、邊緣光、手工斑駁紋理、窗戶發光、枝葉擺動。
import * as THREE from 'three';

export const shared = {
  uTime: { value: 0 },
  uGlow: { value: 1 },
  uRim: { value: 0.4 },
  uRimColor: { value: new THREE.Color('#ffffff') },
  uMottle: { value: 0.1 },
};

function rampTexture({ ramp, steps }) {
  const n = 64;
  const d = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    let t = i / (n - 1);
    if (steps > 0) t = Math.min(1, Math.floor(t * steps) / (steps - 1 || 1));
    const x = t * (ramp.length - 1);
    const k = Math.min(ramp.length - 2, Math.floor(x));
    const v = ramp[k] + (ramp[k + 1] - ramp[k]) * (x - k);
    // toon 材質會用這個值乘上光色，所以背光面也留一點光，暗部不會死黑
    d.fill(Math.round(255 * Math.max(0, (v - ramp[0] * 0.75) / (1 - ramp[0] * 0.75))), i * 4, i * 4 + 4);
  }
  const t = new THREE.DataTexture(d, n, 1);
  t.minFilter = t.magFilter = steps > 0 ? THREE.NearestFilter : THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

export function clayMaterial(theme, { instancedTint = false } = {}) {
  shared.uRim.value = theme.material.rim;
  shared.uMottle.value = theme.material.mottle;
  const m = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: rampTexture(theme.material) });
  // 個別物件的高亮（被選中、正在說話）
  m.userData.uPop = { value: 0 };
  m.userData.uPopColor = { value: new THREE.Color(theme.accent) };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared, { uPop: m.userData.uPop, uPopColor: m.userData.uPopColor });
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 aux; varying vec3 vAux; varying vec3 vWp; uniform float uTime;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vAux = aux;
        vec4 ev_w = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          ev_w = instanceMatrix * ev_w;
        #endif
        ev_w = modelMatrix * ev_w;
        vWp = ev_w.xyz;
        float ev_s = aux.z * sin(uTime * 1.4 + ev_w.x * 0.7 + ev_w.z * 0.9);
        transformed.x += ev_s * 0.09; transformed.z += ev_s * 0.05;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vAux; varying vec3 vWp;
        uniform float uGlow, uRim, uMottle, uPop; uniform vec3 uRimColor, uPopColor;
        float ev_h(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float ev_n(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
          return mix(mix(mix(ev_h(i),ev_h(i+vec3(1,0,0)),f.x),mix(ev_h(i+vec3(0,1,0)),ev_h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(ev_h(i+vec3(0,0,1)),ev_h(i+vec3(1,0,1)),f.x),mix(ev_h(i+vec3(0,1,1)),ev_h(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 ev_p = vAux.x > .5 && vAux.x < 1.5 ? vWp * vec3(9., 1.3, 9.) : vWp * (vAux.x > 1.5 ? 3.6 : 2.0);
        float ev_m = ev_n(ev_p) * .65 + ev_n(ev_p * 2.7) * .35 - .5;
        diffuseColor.rgb *= 1. + ev_m * uMottle * (vAux.x > .5 ? 2.2 : 1.);`)
      .replace('#include <opaque_fragment>', `
        float ev_f = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
        outgoingLight += uRimColor * ev_f * uRim * (.45 + .55 * normal.y) * (diffuseColor.rgb * .7 + .3);
        outgoingLight += uPopColor * uPop * (.12 + ev_f * .9);
        outgoingLight = mix(outgoingLight, diffuseColor.rgb * (.35 + 1.25 * uGlow), vAux.y);
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'ev-clay';
  return m;
}
