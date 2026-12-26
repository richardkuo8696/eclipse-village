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

export async function startHarness() {
  const { outputFiles: [bundle] } = await esbuild.build({
    entryPoints: ['src/net/index.js'], bundle: true, format: 'iife', globalName: 'net', write: false, target: 'es2022',
  });
  const web = createServer(async (req, res) => {
    const path = req.url.split('?')[0];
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
  const browser = await chromium.launch({
    executablePath,
    args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required',
      '--disable-features=WebRtcHideLocalIpsWithMdns'],
  });
  const origin = `http://127.0.0.1:${web.address().port}`;
  const opts = { host: '127.0.0.1', port: peerPort, path: '/', secure: false, config: { iceServers: [] } };

  return {
    origin, opts, browser,
    /** 每位玩家一個獨立的瀏覽器環境，等於各自一台裝置。 */
    async device({ permissions = ['microphone', 'camera'], hash = '' } = {}) {
      const context = await browser.newContext({ permissions, viewport: { width: 390, height: 844 } });
      // 假麥克風的嗶嗶聲會被瀏覽器當雜音消掉，改用穩定的音調，「聽不聽得到」才測得準。
      await context.addInitScript(() => {
        const real = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
        navigator.mediaDevices.getUserMedia = async (want) => {
          if (!want.audio) return real(want);
          const ctx = new AudioContext();
          const tone = ctx.createOscillator();
          const out = ctx.createMediaStreamDestination();
          tone.connect(out);
          tone.start();
          return out.stream;
        };
      });
      const page = await context.newPage();
      page.on('pageerror', (e) => console.error('[pageerror]', e));
      await page.goto(`${origin}/${hash}`);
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
