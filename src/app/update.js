// 網站更新後自動換成新版，不必清快取。只在首頁檢查，不會打斷正在玩的人。
const TRIED = 'eclipse-village:updated-to';
const EVERY_MS = 60_000;

export function newerVersion(current, latest, tried) {
  return current && latest && latest !== current && latest !== tried ? latest : null;
}

export function watchForUpdate({ idle }) {
  const current = document.querySelector('meta[name="build"]')?.content;
  if (!current) return;
  const check = async () => {
    if (!idle() || document.hidden) return;
    try {
      const { v } = await (await fetch('./version.json', { cache: 'no-store' })).json();
      const next = newerVersion(current, v, sessionStorage.getItem(TRIED));
      if (!next || !idle()) return;
      sessionStorage.setItem(TRIED, next); // 同一版只換一次，避免無限重新載入
      const url = new URL(location.href);
      url.searchParams.set('v', next);
      location.replace(url);
    } catch { /* 離線時下次再查 */ }
  };
  check();
  setInterval(check, EVERY_MS);
  document.addEventListener('visibilitychange', check);
}
