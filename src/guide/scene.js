// 小舞台：人、牌、手、圖示。角色動畫與互動教學共用。
// 每個元件用 key 記住，重複呼叫只更新屬性，所以每一格畫面都很便宜。
import { iconBody } from './icons.js';

const NS = 'http://www.w3.org/2000/svg';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** t 從 a 走到 b 時，平滑地從 0 變 1 */
export const ramp = (t, a, b) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** a 出現、b 消失 */
export const pulse = (t, a, b, f = 0.18) => ramp(t, a, a + f) * (1 - ramp(t, b - f, b));
export const mix = (a, b, k) => a + (b - a) * k;
/** 兩點間的弧線位置 */
export const arc = (p, q, k, lift = 26) => {
  const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1, s = Math.sin(Math.PI * k) * lift;
  return [mix(p[0], q[0], k) - (dy / d) * s, mix(p[1], q[1], k) + (dx / d) * s];
};

const COLORS = { wolf: 'var(--ev-wolf)', village: 'var(--ev-village)', scapegoat: 'var(--ev-scapegoat)', accent: 'var(--ev-accent)', person: 'var(--ev-person)', ink: 'var(--ev-ink)' };
const color = (c) => COLORS[c] || c;

export function createScene(svg) {
  const nodes = new Map();
  const get = (key, html, sig = '') => {
    let n = nodes.get(key);
    if (!n) {
      n = document.createElementNS(NS, 'g');
      svg.append(n);
      nodes.set(key, n);
    }
    if (n._sig !== sig) { n.innerHTML = html(); n._sig = sig; }
    return n;
  };
  const place = (n, x, y, s = 1, o = 1, rot = 0, sx = 1) => {
    n.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${(s * sx).toFixed(4)} ${s.toFixed(4)})`);
    n.setAttribute('opacity', clamp(o).toFixed(3));
    n.style.display = o <= 0.001 ? 'none' : '';
    return n;
  };
  return {
    nodes,
    /** 人形，原點在胸口。fall 0..1 倒下 */
    person(key, x, y, { c = 'person', s = 1, o = 1, fall = 0, eyes = 'open' } = {}) {
      const e = eyes === 'closed'
        ? '<path d="M-7-16q2.500 2.500 5 0M2-16q2.500 2.500 5 0" fill="none" stroke="var(--ev-cut)" stroke-width="2" stroke-linecap="round"/>'
        : '<circle cx="-4.500" cy="-16" r="2.200" fill="var(--ev-cut)"/><circle cx="4.500" cy="-16" r="2.200" fill="var(--ev-cut)"/>';
      return place(get(key, () => `<g fill="${color(c)}"><path d="M-22 20Q-22-5 0-5T22 20Z"/><circle cy="-16" r="13"/></g>${e}`, c + eyes),
        x, y + fall * 10, s, o * (1 - fall * 0.55), fall * 82);
    },
    /** 牌。flip 0 = 背面，1 = 正面 face */
    card(key, x, y, { face = 'villager', c = 'village', flip = 0, s = 1, o = 1, rot = 0, glow = 0 } = {}) {
      const up = flip > 0.5;
      const html = () => `<rect x="-14" y="-19" width="28" height="38" rx="5" fill="${up ? color(c) : 'var(--ev-surface)'}" stroke="var(--ev-ink)" stroke-width="2"/>`
        + (up ? `<g transform="translate(-10 -10) scale(.4167)" style="color:var(--ev-bg);--ev-cut:${color(c)}">${iconBody(face)}</g>`
          : `<g transform="translate(-7 -7) scale(.29)" style="color:var(--ev-ink);--ev-cut:var(--ev-surface)" opacity=".7">${iconBody('calm')}</g>`)
        + '<rect class="g" x="-18" y="-23" width="36" height="46" rx="8" fill="none" stroke="var(--ev-accent)" stroke-width="3"/>';
      const n = place(get(key, html, `${up}${face}${c}`), x, y, s, o, rot, Math.max(0.04, Math.abs(Math.cos(Math.PI * flip))));
      n.querySelector('.g').setAttribute('opacity', glow.toFixed(3));
      return n;
    },
    icon(key, name, x, y, { size = 24, c = 'ink', o = 1, rot = 0, under = 'var(--ev-bg)' } = {}) {
      return place(get(key, () => `<g transform="translate(-24 -24)" style="color:${color(c)};--ev-cut:${under}">${iconBody(name)}</g>`, name + c), x, y, size / 48, o, rot);
    },
    /** 指尖在 (x, y) 的手。press 0..1 */
    hand(x, y, { o = 1, press = 0 } = {}) {
      const n = place(get('hand', () => `<g transform="scale(.72) translate(-21 -4)">${iconBody('tap')}</g>`), x + 5 * (1 - press), y + 9 * (1 - press), 1 - press * 0.1, o);
      svg.append(n);
      return n;
    },
    ring(key, x, y, { r = 28, k = 1, o = 1, c = 'accent', w = 4 } = {}) {
      const L = 2 * Math.PI * r;
      return place(get(key, () => `<circle r="${r}" fill="none" stroke="${color(c)}" stroke-width="${w}" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${L}"/>`, `${r}${c}`),
        x, y, 1, k <= 0.001 ? 0 : o).firstElementChild.setAttribute('stroke-dashoffset', (L * (1 - k)).toFixed(2));
    },
    /** 從 p 到 q 的線，k 是畫到哪裡；head 加箭頭 */
    link(key, p, q, { k = 1, o = 1, c = 'accent', w = 4, head = false, dash = '' } = {}) {
      const n = get(key, () => `<line stroke="${color(c)}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dash}"/>${head ? `<path d="M0 0-13-8V8Z" fill="${color(c)}"/>` : ''}`, c + head + dash);
      const ex = mix(p[0], q[0], k), ey = mix(p[1], q[1], k), l = n.firstElementChild;
      l.setAttribute('x1', p[0]); l.setAttribute('y1', p[1]); l.setAttribute('x2', ex); l.setAttribute('y2', ey);
      if (head) n.lastElementChild.setAttribute('transform', `translate(${ex} ${ey}) rotate(${Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI}) translate(7 0)`);
      n.setAttribute('opacity', k <= 0.01 ? 0 : clamp(o).toFixed(3));
    },
    text(key, str, x, y, { size = 26, c = 'ink', o = 1, s = 1 } = {}) {
      return place(get(key, () => `<text text-anchor="middle" dominant-baseline="central" font-family="var(--ev-font)" font-weight="800" font-size="${size}" fill="${color(c)}">${str}</text>`, str + c), x, y, s, o);
    },
  };
}
