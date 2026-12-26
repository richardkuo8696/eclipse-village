// 圖示庫：48x48，雙色。主色 = currentColor，鏤空色 = var(--ev-cut)。
// 換美術風格時只要改 CSS 變數，或用 setIcon() 換掉單一圖示。

const C = 'fill="var(--ev-cut)"';
const F = 'fill="currentColor"';
const line = (w = 4, c = 'currentColor') =>
  `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const cut = (w = 3) => line(w, 'var(--ev-cut)');

const WOLF = `<path ${F} d="M8 4 18 13Q24 11 30 13L40 4 43 22 36 32 28 42Q24 46 20 42L12 32 5 22Z"/>
  <path ${C} d="M12 21 21 25 16 28ZM36 21 27 25 32 28ZM20.500 36h7L24 40.500Z"/>`;
const MOON = `<path ${F} d="M30 5A20 20 0 1 0 43 32 16 16 0 0 1 30 5Z"/>`;
const PERSON = `<circle ${F} cx="24" cy="14" r="10"/><path ${F} d="M5 45Q6 26 24 26T43 45Z"/>`;
const MIC = `<rect ${F} x="16" y="3" width="16" height="26" rx="8"/><path ${line()} d="M9 22a15 15 0 0 0 30 0M24 38v7M16 45h16"/>`;
const BUBBLE = `<path ${F} d="M10 6h28a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H24l-11 10v-10h-3a7 7 0 0 1-7-7V13a7 7 0 0 1 7-7Z"/>`;

const icons = {
  // ---- 每個角色：畫的是「能做什麼」，不是長相 ----
  werewolf: WOLF,
  hushwolf: `<path ${F} d="M7 2 17 10H31L41 2 45 17V29a7 7 0 0 1-7 7H25L14 46V36H10a7 7 0 0 1-7-7V17Z"/>
    <path ${cut(4.5)} d="M17 17 31 30M31 17 17 30"/>`,
  minion: `<path ${F} d="M24 2C12 2 10 13 10 21L3 46H45L38 21C38 13 36 2 24 2Z"/>
    <path ${C} d="M24 8c-6 0-8 5-8 11 0 5 4 8 8 8s8-3 8-8c0-6-2-11-8-11Z"/>
    <g transform="translate(16.500 11.500) scale(.31)">${WOLF}</g>`,
  seer: `<path ${F} d="M2 24Q24 0 46 24 24 48 2 24Z"/><circle ${C} cx="24" cy="24" r="10"/>
    <circle ${F} cx="24" cy="24" r="6"/><circle ${C} cx="27" cy="21" r="2"/>`,
  thief: `<path ${F} d="M2 10Q13 5 24 10 35 5 46 10 46 27 35 27 28 27 24 20 20 27 13 27 2 27 2 10Z"/>
    <path ${C} d="M8 14.500Q14 11.500 19 17 13 21.500 8 14.500ZM40 14.500Q34 11.500 29 17 35 21.500 40 14.500Z"/>
    <path ${line(3.6)} d="M10 38H37M31 32l6 6-6 6"/>`,
  trickster: `<rect ${F} x="2" y="13" width="16" height="23" rx="3"/><rect ${F} x="30" y="13" width="16" height="23" rx="3"/>
    <path ${line(3.4)} d="M12 7Q24 0 35 6M36 1v6h-6M36 42Q24 49 13 43M12 48v-6h6"/>`,
  drunk: `<path ${F} d="M6 14H34V41a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5Z"/><path ${line(4)} d="M35 21h4a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-4"/>
    <circle ${F} cx="11" cy="11" r="7"/><circle ${F} cx="21" cy="8" r="7"/><circle ${F} cx="30" cy="11" r="6"/>
    <path ${cut(3.4)} d="M15 25a5 5 0 1 1 7 4.500q-2 1-2 3"/><circle ${C} cx="20" cy="38.500" r="2.200"/>`,
  insomniac: `<path ${F} d="M31 2A13 13 0 1 0 44 18 10.500 10.500 0 0 1 31 2Z"/>
    <path ${F} d="M2 34Q20 16 38 34 20 52 2 34Z" stroke="var(--ev-cut)" stroke-width="2.500"/><circle ${C} cx="20" cy="34" r="6.500"/><circle ${F} cx="20" cy="34" r="3.500"/>`,
  twins: `<circle ${F} cx="14" cy="14" r="9"/><path ${F} d="M1 45Q1 25 14 25T27 45Z"/>
    <g stroke="var(--ev-cut)" stroke-width="2.500"><circle ${F} cx="34" cy="14" r="9"/><path ${F} d="M21 45Q21 25 34 25T47 45Z"/></g>`,
  hunter: `<path ${line(4)} d="M15 5Q43 9 43 33"/><path ${line(2)} d="M15 5 43 33"/><path ${line(4)} d="M5 43 33 15"/>
    <path ${F} d="M41 7 27 11 37 21ZM3 37l8 8 5-4-9-9Z"/>`,
  villager: `<path ${F} d="M24 3 46 23H40V45H8V23H2Z"/><path ${C} d="M19 45V33a5 5 0 0 1 10 0V45Z"/><circle ${C} cx="24" cy="19" r="3.500"/>`,
  // 皮匠：一張獸皮，上面有針和縫線
  scapegoat: `<path ${F} d="M18 5Q24 9 30 5L33 12Q39 12 44 7L47 15Q40 20 39 26 41 33 46 37L41 44Q34 40 30 41L24 47 18 41Q14 40 7 44L2 37Q7 33 9 26 8 20 1 15L4 7Q9 12 15 12Z"/>
    <path ${cut(3.6)} stroke-dasharray="4.500 6.500" d="M11 35Q20 34 26 25"/>
    <path fill="currentColor" stroke="var(--ev-cut)" stroke-width="2.600" stroke-linejoin="round" d="M22 30 38 7Q43 1 46 4T44 12Z"/><path ${cut(2)} d="M40.500 10.500l2-3"/>`,
  bellringer: `<path ${F} d="M24 2a4 4 0 0 1 4 4C36 8 38 15 38 23c0 7 2 10 6 13H4c4-3 6-6 6-13C10 15 12 8 20 6a4 4 0 0 1 4-4Z"/>
    <path ${F} d="M17 39h14a7 7 0 0 1-14 0Z"/>`,
  alchemist: `<path ${F} d="M15 2H33V7H30V18L43 39Q46 46 38 46H10Q2 46 5 39L18 18V7H15Z"/>
    <path ${C} d="M17 27h14l4 6H13Z"/><circle ${C} cx="18" cy="39" r="2.800"/><circle ${C} cx="30" cy="39" r="2.800"/>`,
  rooster: `<path ${F} d="M15 12Q13 3 19 5 21 0 25 4 31 1 31 8 36 7 34 14Q37 18 37 21L46 26 36 29Q35 36 42 46H7Q14 34 12 22 12 16 15 12Z"/>
    <circle ${C} cx="27" cy="19" r="3"/><path ${F} d="M33 31q6 3 3 9-6-1-5-8Z"/>`,
  mayor: `<path ${F} d="M12 5H36L34 30H46V37H2V30H14Z"/><path ${cut(3)} d="M14 26H34"/>
    <path ${C} d="M24 8.500l2 4.300 4.700.5-3.500 3.200 1 4.700-4.200-2.400-4.200 2.400 1-4.700-3.500-3.200 4.700-.5Z"/>
    <path ${line(3.4)} d="M15 44h.1M24 44h.1M33 44h.1"/>`,

  witch: `<path ${F} fill-rule="evenodd" d="M8 2H18V6H16V15L23 32Q26 42 17 42H9Q0 42 3 32L10 15V6H8ZM13 38Q5 32 7 28 10 25 13 29 16 25 19 28 21 32 13 38Z"/>
    <path ${F} fill-rule="evenodd" d="M30 2H40V6H38V15L45 32Q48 42 39 42H31Q22 42 25 32L32 15V6H30ZM35 23A7 7 0 0 0 31 36V39H39V36A7 7 0 0 0 35 23ZM32.500 28.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM37.500 28.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"/>`,
  guard: `<path ${F} fill-rule="evenodd" d="M24 2Q33 8 44 8 46 34 24 46 2 34 4 8 15 8 24 2ZM13 14V22L16 25V35H21V30A3 3 0 0 1 27 30V35H32V25L35 22V14H30V18H26.500V14H21.500V18H18V14Z"/>`,

  // ---- 月相 ----
  calm: MOON,
  bright: `<circle ${F} cx="24" cy="24" r="12"/><path ${line(4)} d="M24 3v3M24 42v3M3 24h3M42 24h3M9 9l2 2M37 37l2 2M39 9l-2 2M11 37l-2 2"/>`,
  mirror: `<path ${F} d="M20 6a18 18 0 0 0 0 36ZM28 6a18 18 0 0 1 0 36Z"/><path ${cut(3)} d="M15 19l-5 5 5 5M33 19l5 5-5 5"/>`,
  swift: `<path ${F} d="M34 6A19 19 0 1 0 45 30 15 15 0 0 1 34 6Z"/><path ${F} stroke="var(--ev-cut)" stroke-width="2.500" d="M30 8 17 27h9l-4 16 17-22h-9l5-13Z"/>`,
  blood: `<path ${F} d="M24 2Q41 22 41 31a17 17 0 0 1-34 0Q7 22 24 2Z"/><path ${C} d="M29 19a11 11 0 1 0 6 15 9 9 0 0 1-6-15Z"/>`,
  twinfires: [12, 36].map((x) => `<path ${F} d="M${x} 6q11 12 10 22a10 10 0 0 1-20 0q0-7 5-10 2 4 3 4 4-7 2-16Z"/><path ${line(3.600)} d="M${x - 8} 44h16"/>`).join(''),

  // ---- 女巫的藥 ----
  heal: `<path ${F} d="M16 2H32V7H30V16Q44 21 44 32 44 46 24 46T4 32Q4 21 18 16V7H16Z"/><path ${cut(5)} d="M24 23V39M16 31H32"/>`,
  poison: `<path ${F} d="M16 2H32V7H30V16Q44 21 44 32 44 46 24 46T4 32Q4 21 18 16V7H16Z"/><path ${C} d="M24 20a10 9 0 0 0-6 16v4h12v-4a10 9 0 0 0-6-16Z"/><circle ${F} cx="20" cy="29" r="2.600"/><circle ${F} cx="28" cy="29" r="2.600"/>`,

  // ---- 按鈕與狀態 ----
  tap: `<path fill="var(--ev-hand,#fff)" stroke="var(--ev-hand-edge,#1b1b2a)" stroke-width="2.500" stroke-linejoin="round" d="M17 24V7a4 4 0 0 1 8 0V19l1-1a4 4 0 0 1 7 2 4 4 0 0 1 6 3 3.500 3.500 0 0 1 5 3V34c0 8-6 12-13 12-6 0-9-2-12-6L8 30a4 4 0 0 1 6-5.500l3 3Z"/>`,
  mic: MIC,
  micOff: `${MIC}<path ${cut(9)} d="M6 5 42 43"/><path ${line(4)} d="M6 5 42 43"/>`,
  chat: `${BUBBLE}<path ${cut(3.600)} d="M14 20h.1M24 20h.1M34 20h.1"/>`,
  whisper: `<path ${F} d="M3 9H45V39H3Z"/><path ${cut(3)} d="M4 11 24 27 44 11"/>`,
  peace: `<path ${F} d="M2 30Q11 31 16 25 9 14 12 3 25 7 30 19 31 11 38 11 43 11 44 15L48 18 43 20Q43 34 31 38L24 38 16 46 15 37Q6 37 2 30Z"/><circle ${C} cx="38.500" cy="16" r="1.800"/>`,
  lantern: `<path ${line(3.6)} d="M17 10a7 7 0 0 1 14 0"/><path ${F} d="M13 10H35V15H13ZM11 40H37V46H11ZM12 17H36L38 38H10Z"/><path ${C} d="M24 20q7 7 6 11a6 6 0 0 1-12 0q0-3 3-5 1 2 2 2 2-3 1-8Z"/>`,
  hold: `<circle ${line(3.6)} cx="24" cy="12" r="9"/><g transform="translate(5 7) scale(.86)">${'<path fill="currentColor" d="M17 24V7a4 4 0 0 1 8 0V19l1-1a4 4 0 0 1 7 2 4 4 0 0 1 6 3 3.500 3.500 0 0 1 5 3V34c0 8-6 12-13 12-6 0-9-2-12-6L8 30a4 4 0 0 1 6-5.500l3 3Z"/>'}</g>`,
  sleep: `<path ${line(5)} d="M5 22h16L5 43h16M27 5h14L27 23h14"/>`,
  play: `<path ${F} stroke="currentColor" stroke-width="5" stroke-linejoin="round" d="M13 8 38 24 13 40Z"/>`,
  eye: `<path ${F} d="M2 24Q24 2 46 24 24 46 2 24Z"/><circle ${C} cx="24" cy="24" r="8"/>`,
  person: PERSON,
  invite: `<g transform="translate(-6 0)">${PERSON}</g><path stroke="var(--ev-cut)" stroke-width="9" d="M39 3v20M29 13h20"/><path ${line(4.500)} d="M39 5v16M31 13h16"/>`,
  help: `<path ${line(6)} d="M14 15a10 10 0 1 1 15 9q-5 3-5 8"/><circle ${F} cx="24" cy="42" r="4"/>`,
  replay: `<path ${line(5)} d="M9 24a15 15 0 1 0 6-12M16 3v10H6"/>`,
  close: `<path ${line(6)} d="M10 10 38 38M38 10 10 38"/>`,
  check: `<path ${line(7)} d="M7 25 19 37 41 11"/>`,
  star: `<path ${F} d="M24 2l6.500 14.500L46 18 34.500 28.500 38 44 24 36 10 44l3.500-15.500L2 18l15.500-1.500Z"/>`,
  sun: `<circle ${F} cx="24" cy="24" r="10"/><path ${line(4.500)} d="M24 3v4M24 41v4M3 24h4M41 24h4M9 9l3 3M36 36l3 3M39 9l-3 3M12 36l-3 3"/>`,
};

/** 圖示內容（沒有 <svg> 外框），給動畫內嵌用。 */
export const iconBody = (name) => icons[name] || icons.help;

/** 完整 <svg> 字串。label 有值時會被螢幕閱讀器唸出，否則視為裝飾。 */
export function icon(name, { size = '1em', label = '' } = {}) {
  const esc = String(label).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const a11y = label ? `role="img" aria-label="${esc}"` : 'aria-hidden="true"';
  return `<svg class="ev-icon" viewBox="0 0 48 48" width="${size}" height="${size}" ${a11y}>${iconBody(name)}</svg>`;
}

/** 選定美術風格後，可以只換掉某個圖示（傳入 48x48 的 SVG 內容）。 */
export function setIcon(name, body) { icons[name] = body; }
export const iconNames = () => Object.keys(icons);
