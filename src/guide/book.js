// 圖示說明書：所有圖示的意思。公開資訊，每個人看到的內容都一樣，不會標出「你是誰」。
import { ROLES, ROLE_IDS } from '../shared/roles.js';
import { MOONS } from '../shared/moons.js';
import { icon } from './icons.js';
import { createRoleDemo } from './demos.js';
import { ICON_TEXT, LONG_ENDS, LONG_RULES, LONG_STEPS, STEPS } from './labels.js';
import { MODES } from '../engine/modes.js';

const row = (name, title, line) => `<li>${icon(name)}<div><b>${title}</b><span>${line}</span></div></li>`;

const list = (tag, rows) => `<${tag}>${rows.map((r) => row(...r)).join('')}</${tag}>`;

/** roles / moons 可只傳這一局用到的代號。mode 是這一局的玩法，沒給就兩種玩法都說明 */
export function openBook({ mount, mode = null, roles = ROLE_IDS, moons = Object.keys(MOONS), onClose = () => {} }) {
  const long = !mode || MODES[mode]?.long, short = !mode || !long;
  const el = document.createElement('div');
  el.className = 'ev-book';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', '圖示說明');
  el.innerHTML = `<button type="button" class="ev-btn ev-close" aria-label="關閉">${icon('close')}</button><div class="ev-book-in">
    ${short ? `<h2>怎麼玩${long ? '：只有一夜' : ''}</h2>${list('ol', STEPS)}` : ''}
    ${long ? `<h2>怎麼玩${short ? `：${MODES.long.name}，好幾夜` : ''}</h2>${list('ol', LONG_STEPS)}<h2>怎麼贏</h2>${list('ul', LONG_ENDS)}<h2>要知道的事</h2>${list('ul', LONG_RULES)}` : ''}
    <h2>角色</h2><div class="ev-roles"></div>
    ${short ? `<h2>月亮</h2>${list('ul', moons.map((id) => [id, MOONS[id].name, MOONS[id].line]))}` : ''}
    <h2>按鈕</h2><ul>${Object.entries(ICON_TEXT).map(([id, t]) => row(id, ...t)).join('')}</ul></div>`;
  const demos = [...new Set(roles)].filter((id) => ROLES[id]).map((id) => createRoleDemo(id, { discreet: false }));
  el.querySelector('.ev-roles').append(...demos.map((d) => d.el));
  const back = document.activeElement;
  const close = () => { document.removeEventListener('keydown', esc); demos.forEach((d) => d.destroy()); el.remove(); back?.focus?.(); onClose(); };
  const esc = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc);
  el.querySelector('.ev-close').addEventListener('click', close);
  mount.append(el);
  el.querySelector('.ev-close').focus();
  return { close };
}
