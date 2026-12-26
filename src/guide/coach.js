// 手形提示。第一次遇到某個操作時立刻示範；做過之後，只有停住太久才再出現。
import { icon } from './icons.js';

const KEY = 'eclipse-village.learned';

export function createCoach({ layer, anchorOf, idleMs = 6000, storage = safeStorage() }) {
  let learned = new Set();
  try { learned = new Set(JSON.parse(storage.getItem(KEY)) || []); } catch { /* 資料壞了就當作第一次玩 */ }
  const hand = document.createElement('div');
  hand.innerHTML = icon('tap');
  hand.hidden = true;
  layer.append(hand);
  let cur = null, raf = 0, timer = 0;
  const save = () => { try { storage.setItem(KEY, JSON.stringify([...learned])); } catch { /* 無痕模式 */ } };

  const point = () => {
    if (cur.at instanceof Element) {
      const a = cur.at.getBoundingClientRect(), b = layer.getBoundingClientRect();
      return cur.at.isConnected ? { x: a.left - b.left + a.width * 0.86, y: a.top - b.top + a.height * 0.6 } /* 靠右下，不擋按鈕上的字 */ : null;
    }
    // 給一串目標時輪流指，才不會暗示該選誰
    const list = [cur.at].flat();
    return anchorOf(list[Math.floor(performance.now() / 1300) % list.length]);
  };
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const p = point();
    hand.hidden = !p;
    if (p) hand.style.transform = `translate(${p.x - 28}px, ${p.y - 5}px)`; // 指尖對準目標中心
  };
  const reveal = () => { hand.className = `ev-hand ${cur.gesture}`; if (!raf) raf = requestAnimationFrame(frame); };
  const conceal = () => { cancelAnimationFrame(raf); raf = 0; hand.hidden = true; };
  const arm = () => { clearTimeout(timer); if (cur) timer = setTimeout(reveal, learned.has(cur.key) ? idleMs : 350); };

  const api = {
    /** key: 操作名稱，at: 目標 id、一串目標 id，或 DOM 元素，gesture: tap | drag | hold */
    hint(key, at, gesture = 'tap') {
      // 每次畫面更新都可以呼叫，同一個提示不會重來
      if (cur && cur.key === key && String(cur.at) === String(at)) return;
      conceal(); cur = { key, at, gesture }; arm();
    },
    /** 玩家做到了：記住，之後不再主動教 */
    done(key) { learned.add(key); save(); if (cur?.key === key) api.clear(); },
    /** 玩家有動作但還沒完成：先收起手，重新計時 */
    nudge() { if (cur) { conceal(); clearTimeout(timer); timer = setTimeout(reveal, idleMs); } },
    clear() { clearTimeout(timer); conceal(); cur = null; },
    knows: (key) => learned.has(key),
    reset() { learned.clear(); save(); },
    destroy() { api.clear(); hand.remove(); },
  };
  return api;
}

function safeStorage() {
  try { return globalThis.localStorage ?? memory(); } catch { return memory(); }
}
function memory() { const m = {}; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; }
