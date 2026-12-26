// 全遊戲選人的唯一方式：點一下。
// 點夠數量後，光圈轉滿就生效；轉滿前再點一次就取消。所以沒有「確定」按鈕。
//
// 同桌遊玩：所有角色的光圈、時間、按鈕完全一樣。生效後光圈不會消失，
// 還可以一直點出漣漪，所以先點完的人看起來仍然在玩。
import { icon } from './icons.js';

const RING = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="halo" cx="50" cy="50" r="46"/><circle class="rim" cx="50" cy="50" r="46"/><circle class="fill" cx="50" cy="50" r="46" pathLength="100"/></svg>';
const MIN_R = 28;      // 至少 56px，手指才點得準
export const HOLD_MS = 1000;
/** 不在場景裡的目標，顯示成下方的大按鈕 */
const DOCKED = { peace: ['peace', '今天不投任何人'] };

/**
 * @param layer     蓋在遊戲畫面上的元素（需要 position）
 * @param anchorOf  (target) => {x, y, r} | null，相對於 layer 的 CSS 像素
 * @param onCommit  (targets) => void，生效時呼叫一次；跳過時是 []
 * @param onChange  (targets) => void，選取改變時呼叫，可用來讓 3D 人物發光
 */
export function createPicker({ layer, anchorOf, onCommit, onChange = () => {} }) {
  const root = document.createElement('div');
  root.className = 'ev-layer';
  layer.append(root);
  let btns = new Map(), picked = [], opt = null, raf = 0, since = 0, key = null;

  const paint = () => {
    for (const [id, b] of btns) b.setAttribute('aria-pressed', String(picked.includes(id)));
    onChange([...picked]);
  };
  const spark = (b) => {
    const i = document.createElement('i');
    i.className = 'spark';
    i.addEventListener('animationend', () => i.remove());
    b.append(i);
  };
  const shake = (b) => {
    b.classList.remove('shake');
    void b.offsetWidth; // 連點時重新播放
    b.classList.add('shake');
  };
  const choose = (id) => {
    if (!opt) return;
    spark(btns.get(id));
    if (opt.done) return;
    if (opt.decoys.has(id)) { shake(btns.get(id)); return; }
    if (opt.live) {
      if (picked[0] === id) return;
      picked = [id]; paint(); onCommit([id]);
      return;
    }
    if (picked.includes(id)) picked = picked.filter((x) => x !== id);
    else if (picked.length < opt.count) picked.push(id);
    else picked = [...picked.slice(0, -1), id];
    since = picked.length === opt.count ? performance.now() : 0;
    paint();
  };
  const finish = (ids) => { opt.done = true; since = 0; onCommit(ids); };
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const k = opt.done || opt.live ? 1 : since ? Math.max(0, Math.min(1, (now - since) / HOLD_MS)) : 0;
    for (const [id, b] of btns) {
      if (b.classList.contains('ev-btn')) continue;
      const a = anchorOf(id);
      b.hidden = !a;
      if (a) {
        const r = Math.max(MIN_R, a.r);
        b.style.width = b.style.height = `${r * 2}px`;
        b.style.transform = `translate(${a.x - r}px, ${a.y - r}px)`;
      }
      b.querySelector('.fill').style.strokeDashoffset = picked.includes(id) ? 100 - 100 * k : 100;
    }
    if (since && k >= 1) finish([...picked]);
  };
  const dockButton = (name, label, onClick) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ev-btn'; b.innerHTML = icon(name);
    b.setAttribute('aria-label', label);
    b.addEventListener('click', onClick);
    return b;
  };

  function hide() {
    cancelAnimationFrame(raf);
    const had = picked.length;
    raf = since = 0; opt = key = null; picked = []; btns = new Map();
    root.replaceChildren();
    if (had) onChange([]);
  }
  /**
   * targets 目標代號陣列，labelOf(target) 給螢幕閱讀器的名字，count 要點幾個，
   * canSkip 顯示「睡覺」按鈕，live 用於投票：點了立刻生效，可以一直改，
   * decoys 是點不了的目標：光圈長得一樣，點了只有漣漪和輕晃，讓每個人的畫面相同
   */
  function show({ targets, count = 1, canSkip = false, live = false, done = false, selected = [], decoys = [], labelOf = String }) {
    hide();
    opt = { count, live, done, decoys: new Set(decoys.filter((id) => !targets.includes(id))) };
    picked = [...selected];
    const dock = document.createElement('div');
    dock.className = 'ev-dock';
    // 固定用代號排序：疊放次序和 Tab 順序也不能看出哪些是真的目標
    for (const id of [...targets, ...opt.decoys].sort()) {
      let b;
      if (DOCKED[id]) {
        b = dockButton(...DOCKED[id], () => choose(id));
        dock.append(b);
      } else {
        b = document.createElement('button');
        b.type = 'button'; b.className = 'ev-target'; b.innerHTML = RING;
        b.setAttribute('aria-label', labelOf(id));
        if (opt.decoys.has(id)) b.setAttribute('aria-disabled', 'true');
        b.addEventListener('click', () => choose(id));
        root.append(b);
      }
      b.dataset.target = id;
      btns.set(id, b);
    }
    if (canSkip) {
      const b = dockButton('sleep', '跳過', () => {
        if (opt.done) return;
        picked = []; paint(); b.setAttribute('aria-pressed', 'true'); finish([]);
      });
      dock.append(b);
    }
    if (dock.childElementCount) root.append(dock);
    paint();
    raf = requestAnimationFrame(frame);
  }
  /**
   * 每次畫面更新都可以呼叫。turn 是這一輪的代號（例如 `night:1`），換了才會重畫。
   * prompt 直接用引擎的 view.prompt；null 就收起來。
   */
  function update({ prompt, turn, live = false, labelOf, selected, decoys = [] }) {
    if (!prompt) { if (opt) hide(); return; }
    const next = `${turn}|${prompt.targets.join()}|${decoys.join()}`;
    if (next === key) { if (prompt.done && !live) { opt.done = true; since = 0; } return; }
    show({ targets: prompt.targets, count: prompt.max, canSkip: prompt.canSkip, done: !!prompt.done && !live, live, labelOf, selected, decoys });
    key = next;
  }
  return { show, update, hide, destroy() { hide(); root.remove(); }, get active() { return !!opt && !opt.done; } };
}
