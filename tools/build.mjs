// 把 src/app/main.js 打包成 docs/app.js（GitHub Pages 直接讀 docs/）
import * as esbuild from 'esbuild';
import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

// AI 去雜音（RNNoise）在玩家裝置上執行，需要這三個檔案
const NOISE = 'node_modules/@sapphi-red/web-noise-suppressor/dist';
const VOICE = 'docs/assets/voice';
await mkdir(VOICE, { recursive: true });
await copyFile(`${NOISE}/rnnoise.wasm`, `${VOICE}/rnnoise.wasm`);
await copyFile(`${NOISE}/rnnoise_simd.wasm`, `${VOICE}/rnnoise_simd.wasm`);
await copyFile(`${NOISE}/rnnoise/workletProcessor.js`, `${VOICE}/rnnoise-worklet.js`);

const options = {
  entryPoints: { app: 'src/app/main.js' },
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  outdir: 'docs',
  loader: { '.svg': 'text' },
  external: ['/assets/*', './assets/*'],
  logLevel: 'info',
};
if (process.argv.includes('--serve')) {
  const ctx = await esbuild.context({ ...options, minify: false, sourcemap: 'inline' });
  const { port } = await ctx.serve({ servedir: 'docs', port: 8080 });
  console.log(`http://localhost:${port}`);
} else {
  await esbuild.build(options);
  await stampVersion();
}

// 用內容算出版本號，讓瀏覽器在每次更新後都載入新檔
async function stampVersion() {
  const hash = createHash('sha256');
  for (const file of ['docs/app.js', 'docs/app.css']) hash.update(await readFile(file));
  const v = hash.digest('hex').slice(0, 10);
  const page = await readFile('docs/index.html', 'utf8');
  await writeFile('docs/index.html', page
    .replace(/(<meta name="build" content=")[^"]*/, `$1${v}`)
    .replace(/(\.\/app\.(?:css|js))(?:\?v=\w*)?"/g, `$1?v=${v}"`));
  await writeFile('docs/version.json', `${JSON.stringify({ v })}\n`);
}
