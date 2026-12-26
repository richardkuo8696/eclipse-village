// 把 src/app/main.js 打包成 docs/app.js（GitHub Pages 直接讀 docs/）
import * as esbuild from 'esbuild';
import { copyFile, mkdir } from 'node:fs/promises';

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
}
