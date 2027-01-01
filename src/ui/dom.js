// 共用小零件
import { h } from 'preact';
import { useState } from 'preact/hooks';
import htm from 'htm';
import { icon } from '../guide/index.js';
import { theme } from '../scene/theme.js';
import { ROLES } from '../shared/roles.js';

export const html = htm.bind(h);

// 每次繪製時才讀，房主自訂稱呼後會立刻更新
export const roleName = (id) => ROLES[id]?.name ?? '';

const EXTRA = {
  menu: '<path d="M12 19h40M12 32h40M12 45h40" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>',
  voice: '<path d="M12 27v10M22 18v28M32 11v42M42 20v24M52 27v10" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/>',
  bot: '<rect x="14" y="22" width="36" height="28" rx="12" fill="currentColor"/><path d="M32 22v-9" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="11" r="5" fill="currentColor"/><circle cx="25" cy="35" r="4.5" fill="var(--ev-cut)"/><circle cx="39" cy="35" r="4.5" fill="var(--ev-cut)"/>',
  camera: '<rect x="8" y="18" width="34" height="29" rx="9" fill="currentColor"/><path d="M45 29l9-6c2-1 4 0 4 2v16c0 2-2 3-4 2l-9-6z" fill="currentColor"/>',
  cameraOff: '<rect x="8" y="18" width="34" height="29" rx="9" fill="currentColor"/><path d="M45 29l9-6c2-1 4 0 4 2v16c0 2-2 3-4 2l-9-6z" fill="currentColor"/><path d="M12 10l42 45" stroke="var(--ev-cut)" stroke-width="11" stroke-linecap="round"/><path d="M12 10l42 45" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
  flip: '<path d="M14 30a18 18 0 0 1 32-9m4-9v11H39M50 34a18 18 0 0 1-32 9m-4 9V41h11" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>',
  sound: '<path d="M10 25h10l15-12v38L20 39H10c-2 0-3-1-3-3v-8c0-2 1-3 3-3z" fill="currentColor"/><path d="M43 23c5 5 5 13 0 18M50 15c10 9 10 25 0 34" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
  soundOff: '<path d="M10 25h10l15-12v38L20 39H10c-2 0-3-1-3-3v-8c0-2 1-3 3-3z" fill="currentColor"/><path d="M44 25l14 14M58 25L44 39" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/>',
  music: '<path d="M24 47V15l28-6v32" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/><ellipse cx="17" cy="48" rx="10" ry="8" fill="currentColor"/><ellipse cx="45" cy="42" rx="10" ry="8" fill="currentColor"/>',
  musicOff: '<path d="M24 47V15l28-6v32" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/><ellipse cx="17" cy="48" rx="10" ry="8" fill="currentColor"/><ellipse cx="45" cy="42" rx="10" ry="8" fill="currentColor"/><path d="M10 8l44 48" stroke="var(--ev-cut)" stroke-width="11" stroke-linecap="round"/><path d="M10 8l44 48" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
  stone: '<ellipse cx="32" cy="30" rx="17" ry="21" fill="currentColor"/><path d="M37 21a11 11 0 1 0 3 17 9 9 0 0 1-3-17z" fill="var(--ev-cut)"/><path d="M17 55h30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
  plus: '<path d="M32 14v36M14 32h36" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>',
  fire: '<path d="M33 6c3 11 17 16 17 32a18 18 0 0 1-36 0c0-8 5-12 7-19 4 2 6 5 7 9 5-6 6-14 5-22z" fill="currentColor"/><path d="M32 53a9 9 0 0 1-9-9c0-6 6-8 8-14 5 4 10 8 10 14a9 9 0 0 1-9 9z" fill="var(--ev-cut)"/>',
  house: '<path d="M7 32L29 11c2-2 4-2 6 0l22 21c2 2 1 5-2 5h-4v13c0 3-2 5-5 5H18c-3 0-5-2-5-5V37H9c-3 0-4-3-2-5z" fill="currentColor"/><path d="M26 55V43a6 6 0 0 1 12 0v12z" fill="var(--ev-cut)"/>',
  door: '<path d="M15 55V26a17 17 0 0 1 34 0v29z" fill="currentColor"/><circle cx="41" cy="37" r="3.5" fill="var(--ev-cut)"/><path d="M24 32h8m-3-6l6 6-6 6" stroke="var(--ev-cut)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  send: '<path d="M10 30L52 11c2-1 4 1 3 3L39 54c-1 3-4 3-5 0l-6-15-17-5c-3-1-3-3-1-4z" fill="currentColor"/>',
  table: '<ellipse cx="32" cy="35" rx="15" ry="9" fill="currentColor"/><circle cx="32" cy="14" r="6.5" fill="currentColor"/><circle cx="10" cy="29" r="6.5" fill="currentColor"/><circle cx="54" cy="29" r="6.5" fill="currentColor"/><circle cx="19" cy="52" r="6.5" fill="currentColor"/><circle cx="45" cy="52" r="6.5" fill="currentColor"/>',
  apart: '<circle cx="13" cy="24" r="8" fill="currentColor"/><circle cx="51" cy="24" r="8" fill="currentColor"/><path d="M3 50c0-9 4-14 10-14s10 5 10 14zM41 50c0-9 4-14 10-14s10 5 10 14z" fill="currentColor"/><path d="M27 23c3-4 7-4 10 0M25 15c4-6 10-6 14 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
  gear: '<path d="M32 9v46M12 20.500l40 23M52 20.500l-40 23" stroke="currentColor" stroke-width="10" stroke-linecap="round"/><circle cx="32" cy="32" r="16" fill="currentColor"/><circle cx="32" cy="32" r="7" fill="var(--ev-cut)"/>',
  point: '<path d="M22 57V34l-5-6c-3-4 2-8 5-5l5 5V11c0-6 8-6 8 0v15l12 4c4 1 6 4 5 8l-3 13c-1 4-3 6-7 6z" fill="currentColor"/>',
  dice: '<rect x="11" y="11" width="42" height="42" rx="12" fill="currentColor"/><circle cx="23" cy="23" r="4.500" fill="var(--ev-cut)"/><circle cx="41" cy="41" r="4.500" fill="var(--ev-cut)"/><circle cx="32" cy="32" r="4.500" fill="var(--ev-cut)"/>',
  swap: '<path d="M12 23h36m-9-10l10 10-10 10M52 43H16m9-10L15 43l10 10" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
};
const svg = (name) => (EXTRA[name] ? `<svg viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">${EXTRA[name]}</svg>` : icon(name) || '');

export const Icon = ({ name }) => html`<i class="ic" aria-hidden="true" dangerouslySetInnerHTML=${{ __html: svg(name) }} />`;

/** 圓形大按鈕。label 給螢幕閱讀器；show 為 true 時才在下方顯示文字 */
export function Btn({ name, label, sub, show, size = '', on, class: cls = '', guide, ...rest }) {
  return html`<button type="button" class=${`rb ${size} ${on ? 'on' : ''} ${cls}`} aria-label=${label} aria-pressed=${on === undefined ? undefined : String(!!on)} data-guide=${guide} ...${rest}>
    <span class="rb-face"><${Icon} name=${name} /><i class="aim"></i></span>${show && html`<span class="rb-label">${label}${sub && html`<small>${sub}</small>`}</span>`}
  </button>`;
}

/** 角色頭像；圖檔還沒有時顯示圖示 */
export function Face({ role, full = false, class: cls = '' }) {
  const [bad, setBad] = useState({});
  if (!role) return html`<span class=${`face unknown ${cls}`}>?</span>`;
  const src = full ? theme.roleImage(role) : theme.roleFace(role);
  return html`<span class=${`face ${full ? 'full' : ''} ${cls}`} title=${roleName(role)}>
    ${bad[src] ? html`<${Icon} name=${role} />` : html`<img src=${src} alt=${roleName(role)} draggable="false" onError=${() => setBad((b) => ({ ...b, [src]: true }))} />`}
  </span>`;
}
