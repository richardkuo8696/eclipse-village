// 用真的瀏覽器和本機的 PeerJS 伺服器測連線層，不需要外部網路。
import { fork } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import * as esbuild from 'esbuild';
import { chromium } from 'playwright-core';

const dist = 'node_modules/@sapphi-red/web-noise-suppressor/dist/';
const VOICE_FILES = {
  '/assets/voice/rnnoise.wasm': [`${dist}rnnoise.wasm`, 'application/wasm'],
  '/assets/voice/rnnoise_simd.wasm': [`${dist}rnnoise_simd.wasm`, 'application/wasm'],
  '/assets/voice/rnnoise-worklet.js': [`${dist}rnnoise/workletProcessor.js`, 'text/javascript'],
};

const executablePath = [process.env.CHROME_PATH, '/opt/pw-browsers/chromium', '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));

/** 把整個遊戲打包在記憶體裡，其餘檔案直接讀 docs/。 */
async function bundleApp() {
  const { outputFiles } = await esbuild.build({
    entryPoints: { app: 'src/app/main.js' }, bundle: true, format: 'esm', target: 'es2022', outdir: 'out', write: false,
    loader: { '.svg': 'text' }, external: ['/assets/*', './assets/*'],
  });
  return Object.fromEntries(outputFiles.map((f) => [`/game/${f.path.split('/').pop()}`, f.contents]));
}
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', wasm: 'application/wasm', mp3: 'audio/mpeg', webp: 'image/webp', svg: 'image/svg+xml', json: 'application/json', glb: 'model/gltf-binary', woff2: 'font/woff2' };

export async function startHarness({ app = false } = {}) {
  const game = app ? await bundleApp() : {};
  const { outputFiles: [bundle] } = await esbuild.build({
    entryPoints: ['src/net/index.js'], bundle: true, format: 'iife', globalName: 'net', write: false, target: 'es2022',
  });
  const web = createServer(async (req, res) => {
    const path = req.url.split('?')[0];
    if (app && path.startsWith('/game/')) {
      const file = path.endsWith('/') ? `${path}index.html` : path;
      res.setHeader('content-type', MIME[file.split('.').pop()] ?? 'application/octet-stream');
      try { return res.end(game[file] ?? await readFile(`docs/${decodeURIComponent(file.slice(6))}`)); } catch { res.statusCode = 404; return res.end(); }
    }
    if (path === '/') return res.setHeader('content-type', 'text/html').end('<!doctype html><meta charset="utf-8"><body><script src="net.js"></script>');
    if (path === '/net.js') return res.setHeader('content-type', 'text/javascript').end(bundle.contents);
    if (VOICE_FILES[path] && !req.headers.referer?.includes('noai')) {
      const [file, type] = VOICE_FILES[path];
      return res.setHeader('content-type', type).end(await readFile(file));
    }
    res.statusCode = 404;
    res.end();
  });
  await new Promise((r) => web.listen(0, '127.0.0.1', r));
  let peerProcess;
  const startPeer = async (port = 0) => {
    peerProcess = fork(new URL('./peer-server.js', import.meta.url), [port]);
    return (await once(peerProcess, 'message'))[0];
  };
  const stopPeer = async () => { peerProcess.kill('SIGKILL'); await once(peerProcess, 'exit'); };
  const peerPort = await startPeer();
  // LIVE_URL=https://… 時改測正式網址和公用配對服務。
  const live = process.env.LIVE_URL;
  const proxy = live && process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1' } : undefined;
  const browser = await chromium.launch({
    executablePath, proxy,
    args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required',
      '--disable-features=WebRtcHideLocalIpsWithMdns'],
  });
  const origin = `http://127.0.0.1:${web.address().port}`;
  const opts = { host: '127.0.0.1', port: peerPort, path: '/', secure: false, config: { iceServers: [] } };

  return {
    origin, opts, browser, gameUrl: live ? `${live}?debug&quality=low` : `${origin}/game/?debug&quality=low&peer=127.0.0.1:${peerPort}`,
    /** 每位玩家一個獨立的瀏覽器環境，等於各自一台裝置。 */
    async device({ permissions = ['microphone', 'camera'], path = '', tone = 440, speech = '', viewport = { width: 390, height: 844 } } = {}) {
      const context = await browser.newContext({ permissions, viewport });
      // 假麥克風的嗶嗶聲會被瀏覽器當雜音消掉，改用穩定的音調，「聽不聽得到」才測得準。
      // 每台裝置的音調不同，才分得出聽到的是誰。speech 則改播一段真的人聲。
      // 測試玩法時不播教學動畫。about:blank 沒有儲存空間
      await context.addInitScript(() => { try { localStorage.setItem('eclipse-village:intro-seen', '["short","long"]'); } catch { /* 空白頁 */ } });
      await context.addInitScript(({ tone: hz, speech: file }) => {
        // 測試可以把時鐘往前撥，不用真的等完一整局。
        // 沒有顯示卡時畫 3D 很慢，一秒畫四張就夠測試用。
        if (/^\/(game|eclipse-village)\//.test(location.pathname)) {
          window.requestAnimationFrame = (fn) => setTimeout(() => fn(performance.now()), 250);
          window.cancelAnimationFrame = clearTimeout.bind(window);
        }
        const clock = Date.now.bind(Date);
        window.__skip = 0;
        Date.now = () => clock() + window.__skip;
        const real = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
        navigator.mediaDevices.getUserMedia = async (want) => {
          if (!want.audio) return real(want);
          const ctx = new AudioContext();
          const out = ctx.createMediaStreamDestination();
          let source;
          if (file) {
            source = ctx.createBufferSource();
            source.buffer = await ctx.decodeAudioData(await (await fetch(file)).arrayBuffer());
            source.loop = true;
          } else {
            source = ctx.createOscillator();
            source.frequency.value = hz;
          }
          source.connect(out);
          source.start();
          (window.__mics ??= []).push(out.stream.getAudioTracks()[0]);
          return out.stream;
        };
      }, { tone, speech });
      const page = await context.newPage();
      page.on('pageerror', (e) => console.error('[pageerror]', e));
      await page.goto(`${origin}/${path}`);
      return page;
    },
    stopPeerServer: stopPeer,
    restartPeerServer: () => startPeer(peerPort),
    async close() {
      await browser.close();
      web.close();
      web.closeAllConnections();
      await stopPeer();
    },
  };
}

export async function host(page, opts, name = '房主') {
  return page.evaluate(async ({ opts, name }) => {
    window.room = await net.createRoom({ name, peerOptions: opts });
    return room.code;
  }, { opts, name });
}

export async function join(page, opts, code, name = '玩家') {
  return page.evaluate(async ({ opts, code, name }) => {
    try { window.room = await net.joinRoom({ code, name, peerOptions: opts }); return room.id; } catch (e) { return { error: e.code }; }
  }, { opts, code, name });
}

export const until = (page, fn, arg, timeout = 15000) => page.waitForFunction(fn, arg, { timeout, polling: 50 });

/**
 * 直接分析每一路收到的聲音，回傳 { 喇叭真的放出來的音調, 網路上收到的音調 }。
 * 只看連線狀態或圖示都不算數。
 */
export function listen(page, tones, ms = 900) {
  return page.evaluate(async ([tones, ms]) => {
    const ctx = window.__ear ??= new AudioContext();
    window.__ears ??= new Map();
    const played = new Set();
    const received = new Set();
    const end = performance.now() + ms;
    while (performance.now() < end) {
      for (const el of document.querySelectorAll('audio')) {
        if (!el.srcObject) continue;
        if (!window.__ears.has(el.srcObject)) {
          const node = ctx.createAnalyser();
          node.fftSize = 2048;
          node.smoothingTimeConstant = 0;
          ctx.createMediaStreamSource(el.srcObject).connect(node);
          window.__ears.set(el.srcObject, node);
        }
        const node = window.__ears.get(el.srcObject);
        const bins = new Float32Array(node.frequencyBinCount);
        node.getFloatFrequencyData(bins);
        // 每一路只會有一個人，取最強的頻率，封包遺失的雜訊才不會被誤認成別人。
        const peak = bins.indexOf(Math.max(...bins));
        const tone = tones.find((t) => Math.abs(t / (ctx.sampleRate / node.fftSize) - peak) < 1.5);
        if (!tone || bins[peak] < -50) continue;
        received.add(tone);
        if (!el.muted && !el.paused && el.volume > 0) played.add(tone);
      }
      await new Promise((r) => setTimeout(r, 60));
    }
    const sort = (set) => [...set].sort((a, b) => a - b);
    return { played: sort(played), received: sort(received) };
  }, [tones, ms]);
}
