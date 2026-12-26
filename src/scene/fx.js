// 個人特效：地上的魔法陣、光柱、飛舞的花瓣或星星。
// 全部人共用三個繪製呼叫，十二個人同時勝利也不會多花力氣；形狀都在著色器裡畫，不用貼圖。
import * as THREE from 'three';
import { EFFECTS, MOMENTS, cleanEffect } from '../shared/effects.js';

const SLOTS = 12;
const EACH = 56;
const KIND = { arrive: 0, vote: 1, down: 2, win: 3 };

const HEAD = `precision highp float; uniform vec4 at[${SLOTS}]; uniform vec4 how[${SLOTS}]; uniform vec2 turn[${SLOTS}]; uniform vec3 ca[${SLOTS}], cb[${SLOTS}], cc[${SLOTS}];`;
// at = xyz 位置 + 秒數（負的表示沒在用）；how = 哪個時刻、形狀、上升、飄動；turn = 旋轉、長度

export function createFx() {
  const u = {
    at: { value: Array.from({ length: SLOTS }, () => new THREE.Vector4(0, 0, 0, -1)) },
    how: { value: Array.from({ length: SLOTS }, () => new THREE.Vector4()) },
    turn: { value: Array.from({ length: SLOTS }, () => new THREE.Vector2(0, 1)) },
    ca: { value: Array.from({ length: SLOTS }, () => new THREE.Color()) },
    cb: { value: Array.from({ length: SLOTS }, () => new THREE.Color()) },
    cc: { value: Array.from({ length: SLOTS }, () => new THREE.Color()) },
    px: { value: 1 },
  };
  const material = (vertexShader, fragmentShader, more) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: HEAD + vertexShader, fragmentShader: `precision highp float;${fragmentShader}`, ...more });

  const dots = new THREE.BufferGeometry();
  dots.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SLOTS * EACH * 3).map(() => Math.random()), 3));
  const bits = new THREE.Points(dots, material(`uniform float px; varying vec3 col; varying float al, rot, flap; flat varying int shape;
    void main(){
      int s = gl_VertexID / ${EACH}; float n = float(gl_VertexID - s * ${EACH}); vec4 a = at[s], h = how[s];
      float s1 = position.x, s2 = position.y, s3 = position.z, t = a.w, ang = s1 * 6.283, k = h.x;
      vec3 p; float q, life, size = 120. + 130. * s2 * s2; al = 0.;
      if (k < .5) { q = t - s2 * .75; life = 1.1; float r = 1.05 - .3 * q; float w = ang + q * 3.6; p = vec3(cos(w) * r, .1 + q * 2.1, sin(w) * r); }
      else if (k < 1.5) { q = t - s2 * .12; life = n < 26. ? .85 : 0.; p = vec3(cos(ang) * (.5 + s3) * q, 1.7 + (1.7 + s3) * q - 1.5 * q * q, sin(ang) * (.5 + s3) * q); size *= .8; }
      else if (k < 2.5) { q = t - s2 * 1.; life = 1.8; float w = ang + q * 1.1; float r = .25 + s3 * .85; p = vec3(cos(w) * r, .2 + q * 1.05, sin(w) * r); }
      else { q = t - s2 * 1.9; life = 1.7; vec3 v = vec3(cos(ang) * (.4 + s3 * 1.1), 3.9 + s3 * 1.5, sin(ang) * (.4 + s3 * 1.1)); p = vec3(0., .4, 0.) + v * q - vec3(0., 2.2 * q * q, 0.); }
      p.x += sin(q * 3.2 + ang * 3.) * h.w; p.z += cos(q * 2.7 + ang * 2.) * h.w * .6; p.y = max(.06, p.y + h.z * q);
      if (t >= 0. && q > 0. && q < life) al = smoothstep(0., .12, q) * smoothstep(life, life * .6, q);
      col = s3 < .4 ? ca[s] : s3 < .75 ? cb[s] : cc[s]; shape = int(h.y + .5);
      rot = shape == 2 ? 0. : ang + q * turn[s].x * (s1 > .5 ? 1. : -1.); flap = abs(sin(q * 11. + ang)); if (shape == 5) rot = sin(ang) * .6;
      vec4 mv = viewMatrix * vec4(a.xyz + p, 1.); gl_Position = al > 0. ? projectionMatrix * mv : vec4(2., 2., 2., 1.); gl_PointSize = min(120., px * size * 1.5 / -mv.z);
    }`, `varying vec3 col; varying float al, rot, flap; flat varying int shape;
    float rim; float in1(float d){ rim = smoothstep(.16, .06, d); return smoothstep(.02, -.07, d); }
    void main(){
      vec2 q = (gl_PointCoord - .5) * vec2(2., -2.); float c = cos(rot), s = sin(rot); q = mat2(c, -s, s, c) * q; vec2 a = abs(q); float d = length(q), m = 0.;
      if (shape == 0) m = in1(max(d - .82, .66 - length(q - vec2(.42, .12))));
      else if (shape == 1) { float w = length(vec2(q.x * (1.55 - .35 * q.y), q.y)) - .84; m = in1(max(w, .2 - length(vec2(a.x * 1.2, q.y - .86)))); }
      else if (shape == 2) m = in1(length(vec2(q.x * (1.3 + 1.7 * max(q.y, 0.)), q.y * .95 + .05)) - .8);
      else if (shape == 3) { float z = q.y > .12 ? (q.y - .55) * .55 + .12 : (q.y + .4) * .55 - .02; m = in1(abs(q.x - z) - .3 * (1. - a.y * .85)); if (a.y > .9) m = 0.; }
      else if (shape == 4) { float g = mod(atan(q.y, q.x) + .5236, 1.0472) - .5236; vec2 e = d * vec2(cos(g), abs(sin(g))); m = in1(min(max(e.y - .08, e.x - .88), max(abs(e.x - .5 - e.y * .7) - .08, e.y - .3))); }
      else if (shape == 5) { vec2 e = vec2(a.x / mix(.35, 1., flap), q.y); m = in1(min(min(length((e - vec2(.45, .3)) * vec2(1., 1.1)) - .4, length(e - vec2(.32, -.36)) - .28), max(e.x - .06, a.y - .6))); }
      else if (shape == 6) m = in1(pow(a.x, .55) + pow(a.y, .55) - .98);
      else { m = in1(max(a.x - .3 * sqrt(max(0., 1. - q.y * q.y)), a.y - .92)); m *= .55 + .45 * smoothstep(.02, .06, a.x); }
      float alpha = max(max(m, rim * .85), smoothstep(1., 0., d) * .25) * al; if (alpha < .01) discard;
      vec3 edge = col * col * .28 + vec3(.02, .01, .08); // 深色描邊，淺色地面上也看得清楚
      gl_FragColor = vec4(mix(edge, mix(col, vec3(1.), smoothstep(.5, 0., d) * .3), max(m, 1. - rim)), alpha);
      #include <colorspace_fragment>
    }`));

  const plane = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(3.1, 3.1).rotateX(-Math.PI / 2));
  plane.instanceCount = SLOTS;
  /** 魔法陣：外圈、內圈、星形，邊轉邊展開 */
  const circles = new THREE.Mesh(plane, material(`varying vec2 q; varying float t, len, k; varying vec3 a, b;
    void main(){ int s = gl_InstanceID; t = at[s].w; k = how[s].x; len = turn[s].y; a = ca[s]; b = cb[s]; q = uv * 2. - 1.;
      gl_Position = t < 0. ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(at[s].xyz + position + vec3(0., .05, 0.), 1.); }`,
  `varying vec2 q; varying float t, len, k; varying vec3 a, b;
    float line(float d, float w){ return smoothstep(w, w * .35, abs(d)); }
    void main(){ float open = 1. - exp(-t * 6.); float d = length(q) / max(.02, open); float g = atan(q.y, q.x);
      float r1 = g + t * 1.3, r2 = g - t * 1.9;
      float m = line(d - .93, .05) + line(d - .82, .025) + line(d - .46, .03);
      float tri = 6.283 / 3.; for (int i = 0; i < 2; i++) { float w = mod(r1 + float(i) * tri * .5, tri) - tri * .5; m += line(d * cos(w) - .41, .032) * step(d, .84); }
      m += line(d - .65, .05) * step(.5, fract(r2 * 12. / 6.283)) * .8; m = min(m, 1.); float glow = smoothstep(1., .75, d) * .42;
      float fade = step(d, 1.) * smoothstep(len, len * .6, t) * (k > .5 && k < 1.5 ? .75 : 1.); if (max(m, glow) * fade < .01) discard;
      gl_FragColor = vec4(mix(b * b * .22 + vec3(.02, .02, .12), mix(b, a, .35 + .65 * smoothstep(.3, 1., d)) * 1.15, m), max(m, glow) * fade); // 暗底亮線
      #include <colorspace_fragment>
    }`));

  const tube = new THREE.InstancedBufferGeometry().copy(new THREE.CylinderGeometry(1.0, 0.78, 3.4, 24, 1, true).translate(0, 1.7, 0));
  tube.instanceCount = SLOTS;
  /** 光柱：只有進場和勝利有 */
  const beams = new THREE.Mesh(tube, material(`varying vec2 q; varying float t, len; varying vec3 a;
    void main(){ int s = gl_InstanceID; t = at[s].w; len = turn[s].y; a = cb[s]; q = uv; float k = how[s].x; float grow = 1. - exp(-t * 5.);
      gl_Position = t < 0. || (k > .5 && k < 2.5) ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(at[s].xyz + position * vec3(1., grow, 1.), 1.); }`,
  `varying vec2 q; varying float t, len; varying vec3 a;
    void main(){ float ray = .45 + .55 * pow(abs(sin(q.x * 37. + t * 1.4) * sin(q.x * 23. - t * 2.)), .7);
      float m = pow(1. - q.y, 1.6) * ray * .85 * smoothstep(0., .15, t) * smoothstep(len * .8, len * .35, t); if (m < .01) discard;
      gl_FragColor = vec4(mix(a, vec3(1.), .35), m);
      #include <colorspace_fragment>
    }`, { side: THREE.DoubleSide }));

  const group = new THREE.Group();
  for (const [i, m] of [circles, beams, bits].entries()) { m.frustumCulled = false; m.renderOrder = 9 + i; group.add(m); }
  group.visible = false;
  const live = Array.from({ length: SLOTS }, () => null); // { id, at, len }

  return {
    group,
    /** at 是會動的座標，特效跟著人走。wait 是幾秒後開始 */
    play(id, at, moment, effect, wait = 0) {
      const e = EFFECTS[cleanEffect(effect)];
      let i = live.findIndex((x) => x?.id === id);
      if (i < 0) i = live.indexOf(null);
      if (i < 0) i = 0;
      const len = MOMENTS[moment].sec;
      live[i] = { id, at, len, t: -wait };
      u.at.value[i].set(at.x, at.y, at.z, -1);
      u.how.value[i].set(KIND[moment], e.shape, e.rise, e.sway);
      u.turn.value[i].set(e.spin, len);
      for (const [k, c] of [['ca', 0], ['cb', 1], ['cc', 2]]) u[k].value[i].set(e.colors[c]);
      group.visible = true;
    },
    stop() { live.fill(null); for (const v of u.at.value) v.w = -1; group.visible = false; },
    update(dt, px) {
      if (!group.visible) return;
      u.px.value = px;
      live.forEach((x, i) => {
        if (!x) return;
        x.t += dt;
        const done = x.t > x.len;
        u.at.value[i].set(x.at.x, x.at.y, x.at.z, done || x.t < 0 ? -1 : x.t);
        if (done) live[i] = null;
      });
      if (!live.some(Boolean)) group.visible = false;
    },
  };
}
