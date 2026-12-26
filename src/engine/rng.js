// 可重現的亂數。狀態是一個整數，可以跟著遊戲狀態一起存檔。
export function randomSeed() {
  return crypto.getRandomValues(new Uint32Array(1))[0];
}

export function makeRng(box) {
  const next = () => {
    box.rng = (box.rng + 0x6d2b79f5) >>> 0;
    let t = box.rng;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (n) => Math.floor(next() * n);
  const pick = (list) => list[int(list.length)];
  const shuffle = (list) => {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) {
      const j = int(i + 1);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };
  const weighted = (table) => {
    const entries = Object.entries(table);
    let roll = next() * entries.reduce((sum, [, w]) => sum + w, 0);
    for (const [key, w] of entries) if ((roll -= w) < 0) return key;
    return entries[entries.length - 1][0];
  };
  return { next, int, pick, shuffle, weighted };
}
