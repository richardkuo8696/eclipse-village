// 把 src/app/main.js 打包成 docs/app.js（GitHub Pages 直接讀 docs/）
import * as esbuild from 'esbuild';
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
