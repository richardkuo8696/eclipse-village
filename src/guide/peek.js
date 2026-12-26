// 按住才看，放開就蓋住。看身分、看夜晚得到的資訊都用這個動作。
const RING = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="halo" cx="50" cy="50" r="46"/><circle class="rim" cx="50" cy="50" r="46"/></svg>';

/**
 * @param anchorOf  (target) => {x, y, r} | null
 * @param onOpen    開始按住
 * @param onClose   (按了幾毫秒) 放開。切換 App、來電、手指滑出系統手勢也會蓋住
 */
export function createPeek({ layer, anchorOf, onOpen = () => {}, onClose = () => {} }) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'ev-target hold'; b.innerHTML = `${RING}<small class="ev-tag" aria-hidden="true">按住看</small>`; b.hidden = true;
  layer.append(b);
  let target = null, raf = 0, t0 = 0;
  const open = () => { if (!t0 && target != null) { t0 = performance.now(); b.setAttribute('aria-pressed', 'true'); onOpen(target); } };
  const close = () => { if (t0) { const ms = performance.now() - t0; t0 = 0; b.setAttribute('aria-pressed', 'false'); onClose(ms); } };
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const a = anchorOf(target);
    b.hidden = !a;
    if (!a) return;
    b.style.width = b.style.height = `${a.r * 2}px`;
    b.style.transform = `translate(${a.x - a.r}px, ${a.y - a.r}px)`;
  };
  const isKey = (e) => e.key === ' ' || e.key === 'Enter';
  const hidden = () => { if (document.hidden) close(); };
  b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); open(); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) b.addEventListener(type, close);
  b.addEventListener('keydown', (e) => { if (isKey(e)) { e.preventDefault(); open(); } });
  b.addEventListener('keyup', (e) => { if (isKey(e)) close(); });
  b.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('visibilitychange', hidden);
  window.addEventListener('blur', close);
  const hide = () => { close(); cancelAnimationFrame(raf); raf = 0; target = null; b.hidden = true; };
  return {
    show(id, label = '按住看') { if (target === id) return; hide(); target = id; b.setAttribute('aria-label', label); raf = requestAnimationFrame(frame); },
    hide,
    destroy() { hide(); document.removeEventListener('visibilitychange', hidden); window.removeEventListener('blur', close); b.remove(); },
  };
}
