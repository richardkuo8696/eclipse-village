// 麥克風的 AI 去雜音：RNNoise 模型，在玩家自己的裝置上跑，聲音不會送到任何第三方。
// 回音由瀏覽器內建的消除器負責，它直接拿得到喇叭正在播的聲音，延遲最準。
import { RnnoiseWorkletNode } from '@sapphi-red/web-noise-suppressor';

const base = () => new URL('./assets/voice/', document.baseURI).href;
let binary;
const ready = new WeakSet();

async function load(name) {
  const res = await fetch(base() + name);
  if (!res.ok) throw new Error(`${name}: ${res.status}`);
  const bytes = await res.arrayBuffer();
  if (!WebAssembly.validate(bytes)) throw new Error(`${name} 無法在這個瀏覽器執行`);
  return bytes;
}

/** 載入模型。成功回傳 true；檔案不在或瀏覽器不支援時回傳 false，通話改用原始聲音。 */
export async function prepareCleaner(ctx) {
  // 模型只認得 48 kHz。
  if (ready.has(ctx)) return true;
  if (!ctx.audioWorklet || ctx.sampleRate !== 48000) return false;
  try {
    binary ??= load('rnnoise_simd.wasm').catch(() => load('rnnoise.wasm'));
    await Promise.all([binary, ctx.audioWorklet.addModule(`${base()}rnnoise-worklet.js`)]);
    ready.add(ctx);
    return true;
  } catch (err) {
    binary = undefined;
    console.warn('[net] AI 去雜音沒有載入，改用瀏覽器內建的處理', err);
    return false;
  }
}

/** 把麥克風接過模型，回傳處理後的音軌。要先等 prepareCleaner 成功。 */
export async function cleanTrack(ctx, source) {
  const node = new RnnoiseWorkletNode(ctx, { maxChannels: 1, wasmBinary: await binary });
  const out = ctx.createMediaStreamDestination();
  out.channelCount = 1;
  node.connect(out);
  let running = false;
  return {
    track: out.stream.getAudioTracks()[0],
    node,
    /** 靜音或不能說話時停下模型，手機才不會白白耗電發熱。 */
    run(on) {
      if (on === running) return;
      running = on;
      if (on) source.connect(node); else source.disconnect(node);
    },
    stop() { this.run(false); node.disconnect(); node.destroy(); },
  };
}
