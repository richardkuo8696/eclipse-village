// 全遊戲選人的唯一方式：點一下。
// 點夠數量後，光圈轉滿就生效；轉滿前再點一次就取消。所以沒有「確定」按鈕。
//
// 同桌遊玩：所有角色的光圈、時間、按鈕完全一樣。生效後光圈不會消失，
// 還可以一直點出漣漪，所以先點完的人看起來仍然在玩。
import { icon } from './icons.js';
import { ICON_TEXT } from './labels.js';

const RING = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="halo" cx="50" cy="50" r="46"/><circle class="rim" cx="50" cy="50" r="46"/><circle class="fill" cx="50" cy="50" r="46" pathLength="100"/></svg>';
const MIN_R = 28;      // 至少 56px，手指才點得準
export const HOLD_MS = 1000;
/** 不在場景裡的目標，顯示成下方的大按鈕 */
const DOCKED = new Set(['peace']);
/** 對所有角色都一樣的一句話。絕對不要放角色專屬的說明，旁人看得到 */
export const PICK_TEXT = { night: '點一個人或月石', lantern: '送一盞燈給你相信的人', vote: '點你懷疑的人' };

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
  const dockButton = (name, onClick) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ev-btn'; b.innerHTML = `${icon(name)}<small>${ICON_TEXT[name][0]}</small>`;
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
   * text 是下方的一句說明，請用 PICK_TEXT，每個人都要相同，
   * icons 是光圈上的小圖示 { 目標: 圖示代號 }，只能用在別人看不到畫面的時候，
   * decoys 是點不了的目標：光圈長得一樣，點了只有漣漪和輕晃，讓每個人的畫面相同
   */
  function show({ targets, count = 1, canSkip = false, live = false, done = false, selected = [], decoys = [], text = '', labelOf = String, icons = null }) {
    hide();
    opt = { count, live, done, decoys: new Set(decoys.filter((id) => !targets.includes(id))) };
    picked = [...selected];
    const dock = document.createElement('div');
    dock.className = 'ev-dock';
    // 固定用代號排序：疊放次序和 Tab 順序也不能看出哪些是真的目標
    for (const id of [...targets, ...opt.decoys].sort()) {
      let b;
      if (DOCKED.has(id)) {
        b = dockButton(id, () => choose(id));
        dock.append(b);
      } else {
        b = document.createElement('button');
        b.type = 'button'; b.className = 'ev-target'; b.innerHTML = RING + (icons?.[id] ? `<span class="badge">${icon(icons[id])}</span>` : '');
        b.setAttribute('aria-label', labelOf(id));
        if (opt.decoys.has(id)) b.setAttribute('aria-disabled', 'true');
        b.addEventListener('click', () => choose(id));
        root.append(b);
      }
      b.dataset.target = id;
      btns.set(id, b);
    }
    if (canSkip) {
      const b = dockButton('sleep', () => {
        if (opt.done) return;
        picked = []; paint(); b.setAttribute('aria-pressed', 'true'); finish([]);
      });
      dock.append(b);
    }
    if (text) {
      const p = document.createElement('p');
      p.className = 'ev-say'; p.textContent = text; p.setAttribute('role', 'status');
      dock.prepend(p);
    }
    if (dock.childElementCount) root.append(dock);
    paint();
    raf = requestAnimationFrame(frame);
  }
  /**
   * 每次畫面更新都可以呼叫。turn 是這一輪的代號（例如 `night:1`），換了才會重畫。
   * prompt 直接用引擎的 view.prompt；null 就收起來。
   */
  function update({ prompt, turn, live = false, labelOf, selected, decoys = [], text, icons }) {
    if (!prompt) { if (opt) hide(); return; }
    const next = `${turn}|${prompt.targets.join()}|${decoys.join()}`;
    if (next === key) { if (prompt.done && !live) { opt.done = true; since = 0; } return; }
    show({ targets: prompt.targets, count: prompt.max, canSkip: prompt.canSkip, done: !!prompt.done && !live, live, labelOf, selected, decoys, text, icons });
    key = next;
  }
  return { show, update, hide, destroy() { hide(); root.remove(); }, get active() { return !!opt && !opt.done; } };
}
