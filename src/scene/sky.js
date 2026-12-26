// 天空、月蝕、雲、營火、火星
import * as THREE from 'three';
import { ball, turn, paint, merge, rng } from './shapes.js';

export function createSky() {
  const u = {
    top: { value: new THREE.Color() }, horizon: { value: new THREE.Color() }, moonColor: { value: new THREE.Color() },
    stars: { value: 0 }, eclipse: { value: 0 }, day: { value: 0 }, uTime: { value: 0 },
    moonDir: { value: new THREE.Vector3(0.06, 0.4, -1).normalize() },
  };
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position.z = gl_Position.w * .99999; }',
    fragmentShader: `
      varying vec3 d; uniform vec3 top, horizon, moonColor, moonDir; uniform float stars, eclipse, day, uTime;
      float h(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      void main(){
        vec3 n = normalize(d);
        float t = pow(clamp(n.y * 1.15 + .06, 0., 1.), .62);
        vec3 c = mix(horizon, top, t);
        // 星星：大小不一，圓圓的，慢慢閃
        vec3 g = n * 46.; vec3 id = floor(g); vec3 f = fract(g) - .5;
        float r = h(id);
        float tw = .65 + .35 * sin(uTime * (1. + r * 2.) + r * 40.);
        float s = smoothstep(.16 + .16 * fract(r * 31.), .0, length(f)) * step(.93, r) * tw;
        c += s * stars * smoothstep(.02, .3, n.y) * vec3(1., .95, .82);
        // 月亮與月蝕
        vec3 mx = normalize(cross(vec3(0,1,0), moonDir)); vec3 my = cross(moonDir, mx);
        vec2 p = vec2(dot(n, mx), dot(n, my)) / .15;
        float front = step(0., dot(n, moonDir));
        float l = length(p);
        float disc = smoothstep(1., .97, l) * front;
        float cr = 0.;
        cr += smoothstep(.26, .2, length(p - vec2(-.35, .3))); cr += smoothstep(.18, .13, length(p - vec2(.3, -.42)));
        cr += smoothstep(.13, .09, length(p - vec2(-.1, -.3))); cr += smoothstep(.12, .08, length(p - vec2(.42, .28)));
        cr += smoothstep(.09, .06, length(p - vec2(-.6, -.25)));
        vec3 mc = moonColor * (1.05 - .1 * cr) * (1.02 - .22 * l * l);
        vec2 sh = p - vec2(.95, .55) * mix(2.6, .42, eclipse);
        float dark = smoothstep(1.03, .93, length(sh));
        mc = mix(mc, mix(top, vec3(.55, .22, .24), .45), dark * step(.001, eclipse) * .94);
        c = mix(c, mc, disc);
        float halo = exp(-max(l - 1., 0.) * 1.9) * (1. - disc) * front;
        c += moonColor * halo * mix(.26, .16, day);
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(110, 32, 20), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, u };
}

export function createClouds(material) {
  const rnd = rng(11);
  const group = new THREE.Group();
  const kinds = [0, 1, 2].map(() => {
    const list = [];
    const n = 5 + Math.floor(rnd() * 3);
    for (let i = 0; i < n; i++) {
      const x = (i - n / 2) * 1.5;
      const r = 1.1 + Math.sin(((i + 0.5) / n) * Math.PI) * 1.2;
      list.push(paint(ball(r, { detail: 2, sy: 0.72 }).translate(x, r * 0.3, rnd.range(-0.5, 0.5)), '#ffffff', { dark: 0.86 }));
    }
    return merge(list);
  });
  for (let i = 0; i < 9; i++) {
    const m = new THREE.Mesh(kinds[i % 3], material);
    const a = (i / 9) * Math.PI * 2;
    m.position.set(Math.cos(a) * rnd.range(34, 46), rnd.range(14, 25), Math.sin(a) * rnd.range(34, 46));
    m.rotation.y = -a + Math.PI / 2;
    m.scale.setScalar(rnd.range(0.8, 1.4));
    group.add(m);
  }
  return group;
}

export function createFire(theme) {
  const group = new THREE.Group();
  const time = { value: 0 };
  const cool = { value: 0 };
  const power = { value: 1 };
  const f = theme.fire;
  const flame = (warm, cold, s, h, off) => {
    const geo = turn([[0.02, 0], [0.42, 0.12], [0.5, 0.4], [0.34, 0.85], [0.13, 1.3], [0.001, 1.62]], { seg: 20, rings: 26 });
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uTime: time, cool, power, a: { value: new THREE.Color(warm) }, b: { value: new THREE.Color(cold) }, off: { value: off } },
      vertexShader: `uniform float uTime, off, power; varying float y; varying vec3 vN; varying vec3 vV;
        void main(){ vec3 p = position; y = p.y / 1.62; float t = uTime * 3.4 + off;
          float k = y * y;
          p.x += (sin(t + p.y * 3.4) * .17 + sin(t * 1.7 + p.y * 5.) * .07) * k;
          p.z += (cos(t * 1.2 + p.y * 3.) * .15) * k;
          p.xz *= 1. + sin(t * 2.1 + p.y * 7. + atan(p.z, p.x) * 3.) * .07;
          p.y *= (.88 + .13 * sin(t * 1.3)) * (.35 + .65 * power);
          vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 a, b; uniform float cool; varying float y; varying vec3 vN; varying vec3 vV;
        void main(){ vec3 c = mix(a, b, cool); float e = abs(dot(normalize(vN), normalize(vV)));
          gl_FragColor = vec4(c * (1.15 + .35 * (1. - y)), smoothstep(.02, .42, e) * smoothstep(1.02, .7, y)); 
          #include <colorspace_fragment>
        }`,
    });
    const m = new THREE.Mesh(geo, mat);
    m.scale.set(s, h, s);
    m.position.y = 0.16;
    return m;
  };
  const a = flame(f.outer, f.coolOuter, 1.25, 1.2, 0);
  const b = flame(f.mid, f.coolMid, 0.92, 0.95, 1.7);
  const c = flame(f.core, f.coolCore, 0.55, 0.62, 3.1);
  [a, b, c].forEach((m, i) => { m.renderOrder = 5 + i; group.add(m); });
  for (let i = 0; i < 3; i++) {
    const s = flame(f.outer, f.coolOuter, 0.55, 0.62, i * 2 + 0.8);
    const g = (i / 3) * Math.PI * 2;
    s.position.set(Math.cos(g) * 0.42, 0.14, Math.sin(g) * 0.42);
    s.renderOrder = 4;
    group.add(s);
  }

  const light = new THREE.PointLight(f.light, 30, 22, 1.7);
  light.position.set(0, 1.5, 0);
  group.add(light);
  const warm = new THREE.Color(f.light);
  const cold = new THREE.Color(f.coolLight);

  // 地上的光暈，沒有後製時也有溫度
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { c: { value: new THREE.Color() }, k: { value: 1 } },
    vertexShader: 'varying vec2 v; void main(){ v = uv * 2. - 1.; vec4 mv = modelViewMatrix * vec4(0,0,0,1); mv.xy += position.xy * 6.4; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'varying vec2 v; uniform vec3 c; uniform float k; void main(){ float a = pow(max(0., 1. - length(v)), 2.6); gl_FragColor = vec4(c * a * k, 1.); }',
  }));
  glow.position.y = 1.0;
  glow.renderOrder = 8;
  group.add(glow);

  const N = 46;
  const seeds = new Float32Array(N * 3);
  for (let i = 0; i < N * 3; i++) seeds[i] = Math.random();
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(seeds, 3));
  pg.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);
  const sparks = new THREE.Points(pg, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: time, c: glow.material.uniforms.c, px: { value: 1 } },
    vertexShader: `uniform float uTime, px; varying float a; void main(){ float t = fract(uTime * (.12 + position.y * .14) + position.x);
      float g = position.z * 6.283; float r = .3 + t * (.5 + position.y);
      vec3 p = vec3(cos(g + t * 3.) * r, .5 + t * 4.6, sin(g + t * 2.4) * r); a = (1. - t) * smoothstep(0., .1, t);
      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = px * (30. + 34. * position.y) / -mv.z; }`,
    fragmentShader: 'uniform vec3 c; varying float a; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(c * smoothstep(.5, .1, d) * a * 1.6, 1.); }',
  }));
  sparks.renderOrder = 9;
  group.add(sparks);

  return {
    group,
    update(t, s, px, halo = 1) {
      time.value = t;
      cool.value = s.fireCool;
      power.value = s.fire;
      const fl = 1 + Math.sin(t * 9) * 0.05 + Math.sin(t * 14.7) * 0.05 + Math.sin(t * 23) * 0.03;
      light.color.lerpColors(warm, cold, s.fireCool);
      light.intensity = 26 * s.fire * fl * (0.35 + 0.65 * Math.min(1, s.stars + s.eclipse + s.glow * 0.6));
      glow.material.uniforms.c.value.copy(light.color);
      glow.material.uniforms.k.value = 0.34 * halo * s.fire * fl * (0.3 + 0.7 * Math.min(1, s.glow));
      sparks.material.uniforms.px.value = px;
    },
  };
}

/** 飄在廣場上的月光微粒 */
export function createMotes(theme, count) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < pos.length; i++) pos[i] = Math.random();
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const u = { uTime: { value: 0 }, px: { value: 1 }, k: { value: 1 }, c: { value: new THREE.Color(theme.colors.mote) }, c2: { value: new THREE.Color(theme.colors.gold) } };
  const m = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: u,
    vertexShader: `uniform float uTime, px; varying float a, w; void main(){ float t = uTime * .05;
      vec3 p = vec3((position.x - .5) * 24., fract(position.y + t * (.3 + position.z)) * 6.5, (position.z - .5) * 34. + 4.);
      p.x += sin(uTime * .5 + position.z * 40.) * .5; p.z += cos(uTime * .4 + position.x * 40.) * .4;
      w = step(.82, fract(position.x * 57.)); a = smoothstep(0., .8, p.y) * smoothstep(6.5, 4.5, p.y) * (.55 + .45 * sin(uTime * 1.6 + position.x * 90.));
      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = min(px * (34. + 70. * fract(position.z * 31.)) / -mv.z, 16. * px + 6.); }`,
    fragmentShader: 'uniform vec3 c, c2; uniform float k; varying float a, w; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(mix(c, c2, w) * (smoothstep(.5, .05, d) * .55 + smoothstep(.2, .1, d) * .6) * a * k, 1.); }',
  }));
  m.frustumCulled = false;
  m.renderOrder = 7;
  return { mesh: m, u };
}

export function createSmoke(points) {
  const n = points.length * 7;
  const pos = new Float32Array(n * 3);
  const k = new Float32Array(n);
  points.forEach((p, i) => { for (let j = 0; j < 7; j++) { pos.set([p.x, p.y, p.z], (i * 7 + j) * 3); k[i * 7 + j] = j / 7 + i * 0.13; } });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('k', new THREE.BufferAttribute(k, 1));
  const u = { uTime: { value: 0 }, c: { value: new THREE.Color('#fff') }, px: { value: 1 } };
  const m = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: u,
    vertexShader: `attribute float k; uniform float uTime, px; varying float a; void main(){ float t = fract(uTime * .09 + k);
      vec3 p = position + vec3(sin(t * 5. + k * 9.) * .3 + t * 1.4, t * 3.6, 0.); a = (1. - t) * smoothstep(0., .15, t);
      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = px * (260. + 760. * t) / -mv.z; }`,
    fragmentShader: `uniform vec3 c; varying float a; void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); 
      gl_FragColor = vec4(c * (.86 + .3 * (.5 - gl_PointCoord.y)), smoothstep(.5, .3, d) * a * .5); 
      #include <colorspace_fragment>
    }`,
  }));
  m.frustumCulled = false;
  return { mesh: m, u };
}
