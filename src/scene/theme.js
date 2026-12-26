// 美術的唯一替換點。Richard 選定風格後只改這個檔案（或用 mergeTheme 疊一份覆寫）。
// 場景與角色都從這個物件取色，不在別處寫死顏色。介面的顏色與字體在 src/art/theme.css。

const baseTheme = {
  id: 'anime',

  accent: '#ffb63d', // 被選中、正在說話的光

  // 材質：cuts 是 [位置, 亮度]，soft 越小明暗越分明；outline 是墨線粗細，0 就不畫
  material: { cuts: [[0, 0.3], [0.5, 0.66], [0.62, 1]], soft: 0.012, rim: 0.5, mottle: 0.035, outline: 0.0021, ink: '#2a1838' },

  post: { bloom: 0.34, bloomThreshold: 0.92, bloomRadius: 0.7, exposure: 1.0 },

  // 每個階段的天空與燈光。sun 是主光方向，夜晚時是月光
  phases: {
    dusk: {
      top: '#3b3a86', horizon: '#ff9d7a', fog: '#c9808f', fogNear: 20, fogFar: 74,
      sun: '#ffd0a0', sunPower: 2.1, sunDir: [-0.55, 0.5, 0.35],
      sky: '#b3a6f0', ground: '#8a6a6a', ambient: 1.55,
      stars: 0.35, moon: '#fff0cf', eclipse: 0.0, glow: 1.0, fire: 0.8, fireCool: 0,
    },
    night: {
      top: '#0d1036', horizon: '#3d4a97', fog: '#2c3777', fogNear: 14, fogFar: 62,
      sun: '#9db8ff', sunPower: 1.5, sunDir: [0.45, 0.75, 0.3],
      sky: '#5a6ce0', ground: '#3a2a66', ambient: 1.15,
      stars: 1.0, moon: '#fff4d6', eclipse: 0.62, glow: 1.25, fire: 0.62, fireCool: 1,
    },
    dawn: {
      top: '#6f9fe6', horizon: '#ffd3a1', fog: '#ffcfae', fogNear: 22, fogFar: 82,
      sun: '#ffd9a0', sunPower: 2.6, sunDir: [-0.7, 0.42, 0.3],
      sky: '#b9ccff', ground: '#a8806a', ambient: 1.45,
      stars: 0.0, moon: '#fff7e2', eclipse: 0.0, glow: 0.35, fire: 0.8, fireCool: 0,
    },
    day: {
      top: '#4fa3ee', horizon: '#d5f0ff', fog: '#cfeaf6', fogNear: 28, fogFar: 96,
      sun: '#fff0cc', sunPower: 2.35, sunDir: [-0.45, 0.85, 0.4],
      sky: '#cfe4ff', ground: '#9aa06a', ambient: 1.5,
      stars: 0.0, moon: '#ffffff', eclipse: 0.0, glow: 0.1, fire: 0.85, fireCool: 0,
    },
    vote: {
      top: '#4a3478', horizon: '#ff9a72', fog: '#a5648a', fogNear: 18, fogFar: 70,
      sun: '#ffc79a', sunPower: 2.0, sunDir: [-0.6, 0.42, 0.45],
      sky: '#a793ea', ground: '#7a5a78', ambient: 1.5,
      stars: 0.35, moon: '#ffd7a8', eclipse: 0.3, glow: 1.0, fire: 0.8, fireCool: 0,
    },
  },

  colors: {
    grass: ['#5f9a4c', '#86bd58', '#a6cf6a'], path: ['#c79a68', '#e2bd87'],
    cobble: ['#b5a596', '#cdbdaa', '#9f93a0'], hill: ['#5c8f63', '#4c7a70'],
    plaster: ['#fff0d2', '#ffe0bd', '#f6e6e0', '#e9efd9'],
    wood: ['#8a5636', '#a66b42', '#6f432e'], roof: ['#d8604a', '#4f86a8', '#8a66b0', '#d9913f', '#5f9a7c'],
    stone: ['#a79fae', '#c0b7c0'], leaf: ['#4f9455', '#77b556', '#e0993f', '#d8733f'],
    pine: ['#2f7a63', '#4fa076'], glass: '#ffd27a', flower: ['#ff8fa3', '#ffd45e', '#ffffff', '#a98bff'],
    pumpkin: '#f08a35', cream: '#fff6e4',
  },

  fire: { outer: '#ff6a24', mid: '#ffab2e', core: '#fff2b0', coolOuter: '#4a63ff', coolMid: '#7fc0ff', coolCore: '#f0fbff', light: '#ffb070', coolLight: '#86aaff' },

  // 每個座位一種代表色，最多 12 人
  players: ['#e8604c', '#3f8fd6', '#f2b33d', '#57ab66', '#9a6bd0', '#ef8a3c', '#35aba6', '#e678a8', '#7b8f3a', '#6a7fe0', '#b86a4a', '#8d93a5'],
  skin: ['#ffd9b8', '#f3bd93', '#d99a6c', '#a86f4b', '#ffe3cb', '#c9865a'],

  // 有角色模型時填入 (roleId) => THREE.Group，身分揭曉時會換上；沒有就用內建造型
  buildRole: null,
  roleImage: (id) => `./assets/roles/${id}.webp`,
  roleFace: (id) => `./assets/roles/${id}-face.webp`,
  roleIcon: (id) => `./assets/icons/${id}.svg`,
};

export function mergeTheme(base, over = {}) {
  const out = { ...base };
  for (const [k, v] of Object.entries(over)) {
    out[k] = v && typeof v === 'object' && !Array.isArray(v) ? mergeTheme(base[k] ?? {}, v) : v;
  }
  return out;
}

export const theme = baseTheme;
