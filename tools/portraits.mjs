// 從角色模型算出卡片用的立繪與頭像：node tools/portraits.mjs [chromium 路徑]
// 輸出 docs/assets/roles/<id>.webp（半身）與 <id>-face.webp（臉）
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import esbuild from 'esbuild';
import { chromium } from 'playwright-core';

const page = `
import * as THREE from 'three';
import { createModels } from './src/scene/models.js';
import { clayMaterial, inkMaterial, shared } from './src/scene/material.js';
import { theme } from './src/scene/theme.js';
const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
r.toneMapping = THREE.NeutralToneMapping;
shared.uRimColor.value.set('#9db8ff'); shared.uFlat.value = 1;
const models = createModels(theme, { base: 'http://ev.test/', material: (o) => clayMaterial(theme, o), ink: (k) => inkMaterial(theme, k) });
window.shoot = async (id) => {
  const scene = new THREE.Scene();
  const sun = new THREE.DirectionalLight('#fff4de', 2.3); sun.position.set(-2, 3, 4);
  scene.add(new THREE.HemisphereLight('#c4d2ff', '#7078a8', 1.7), sun);
  const m = await models.role(id, '#4f7fe0', 0);
  m.root.rotation.y = 0.24;
  scene.add(m.root);
  m.update(0, { sleep: 0, talk: 0, raise: 0, walk: 0 }, 0, false);
  scene.updateMatrixWorld(true);
  const head = new THREE.Vector3(); m.root.traverse((o) => { if (o.name === 'head') o.getWorldPosition(head); });
  const shot = (w, h, y, span) => {
    const cam = new THREE.PerspectiveCamera(20, w / h, 0.1, 50);
    const d = span / 2 / Math.tan(Math.PI / 18);
    cam.position.set(head.x * 0.6, y + 0.05, d); cam.lookAt(head.x * 0.6, y, 0);
    r.setSize(w * 2, h * 2, false); r.render(scene, cam);
    const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(r.domElement, 0, 0, w, h);
    return c.toDataURL('image/webp', 0.86).split(',')[1];
  };
  const out = [shot(360, 514, head.y - 0.12, 1.42), shot(160, 160, head.y + 0.17, 0.82)];
  m.dispose();
  return out;
};`;
const out = await esbuild.build({ stdin: { contents: page, resolveDir: process.cwd() }, bundle: true, write: false, format: 'iife' });
const { roles } = JSON.parse(readFileSync('docs/assets/models/manifest.json'));
mkdirSync('docs/assets/roles', { recursive: true });
const browser = await chromium.launch({ executablePath: process.argv[2] ?? '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const tab = await browser.newPage();
await tab.route('http://ev.test/**', (q) => {
  const name = new URL(q.request().url()).pathname.slice(1);
  return name ? q.fulfill({ body: readFileSync(`docs/assets/models/${name}`) }) : q.fulfill({ contentType: 'text/html', body: '<body></body>' });
});
await tab.goto('http://ev.test/');
await tab.addScriptTag({ content: out.outputFiles[0].text });
for (const id of Object.keys(roles)) {
  const [full, face] = await tab.evaluate((x) => window.shoot(x), id);
  writeFileSync(`docs/assets/roles/${id}.webp`, Buffer.from(full, 'base64'));
  writeFileSync(`docs/assets/roles/${id}-face.webp`, Buffer.from(face, 'base64'));
}
await browser.close();
