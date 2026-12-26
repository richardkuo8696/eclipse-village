// 美術的唯一替換點。換風格只改這個檔案（或用 mergeTheme 疊一份覆寫）。
// 場景與角色都從這個物件取色，不在別處寫死顏色。介面的顏色在 src/ui/ui.css 最上面。

const baseTheme = {
  id: 'moonlit', // Richard 選的 A 月夜奇幻：銀藍月光、金邊、飄逸

  accent: '#ffd67a', // 被選中、正在說話的光

  // 材質：cuts 是 [位置, 亮度]，soft 越小明暗越分明；outline 是墨線粗細，0 就不畫
  material: { cuts: [[0, 0.36], [0.48, 0.68], [0.62, 1]], soft: 0.014, rim: 0.85, mottle: 0.03, outline: 0.0016, ink: '#121539' },

  post: { bloom: 0.26, bloomThreshold: 0.96, bloomRadius: 0.6, exposure: 1.0 },

  // 每個階段的天空與燈光。sun 是主光方向，夜晚時是月光。四個時段都留著月亮，只換冷暖與明暗
  phases: {
    dusk: {
      top: '#0f1758', horizon: '#6c78d8', fog: '#4552a8', fogNear: 20, fogFar: 76,
      sun: '#c9d6ff', sunPower: 2.1, sunDir: [0.5, 0.62, 0.45],
      sky: '#7f95f5', ground: '#4a4688', ambient: 1.4,
      stars: 0.9, moon: '#ffe9b4', eclipse: 0.72, glow: 1.15, fire: 0.85, fireCool: 0,
    },
    night: {
      top: '#080d38', horizon: '#2c419c', fog: '#22327c', fogNear: 14, fogFar: 62,
      sun: '#9cbcff', sunPower: 1.7, sunDir: [0.45, 0.75, 0.3],
      sky: '#5672ec', ground: '#2c2a6a', ambient: 1.2,
      stars: 1.0, moon: '#ffe9b0', eclipse: 0.78, glow: 1.3, fire: 0.62, fireCool: 1,
    },
    dawn: {
      top: '#5a7fe0', horizon: '#ffdcb4', fog: '#c3c4ee', fogNear: 22, fogFar: 84,
      sun: '#ffe2b0', sunPower: 2.4, sunDir: [-0.7, 0.45, 0.35],
      sky: '#b4c6ff', ground: '#7d78a8', ambient: 1.5,
      stars: 0.15, moon: '#fff6dc', eclipse: 0.0, glow: 0.6, fire: 0.8, fireCool: 0,
    },
    day: {
      top: '#3568d6', horizon: '#c6dcff', fog: '#a9c4f2', fogNear: 26, fogFar: 92,
      sun: '#fff0cf', sunPower: 2.25, sunDir: [-0.45, 0.85, 0.4],
      sky: '#bcd0ff', ground: '#7480b0', ambient: 1.55,
      stars: 0.0, moon: '#ffffff', eclipse: 0.0, glow: 0.45, fire: 0.85, fireCool: 0,
    },
    vote: {
      top: '#231a62', horizon: '#c07ab8', fog: '#6f5aa6', fogNear: 18, fogFar: 72,
      sun: '#e6c8ff', sunPower: 2.0, sunDir: [-0.55, 0.5, 0.45],
      sky: '#9385f0', ground: '#594a86', ambient: 1.55,
      stars: 0.7, moon: '#ffd79a', eclipse: 0.4, glow: 1.15, fire: 0.9, fireCool: 0,
    },
  },

  colors: {
    grass: ['#2f6f76', '#46938a', '#6fb5a0'], path: ['#7f86b8', '#a2a9d4'],
    cobble: ['#8a93c4', '#a3abd8', '#7780b4'], hill: ['#35589a', '#2c4a8a'],
    plaster: ['#ffe9c9', '#f6dcc0', '#eee2ea', '#e2e4f2'],
    wood: ['#6a4238', '#87553f', '#4f3036'], roof: ['#b5483f', '#3f5fae', '#6d4bb0', '#4a5fc0', '#8a4a8e'],
    stone: ['#8f97c2', '#abb3da'], leaf: ['#2f7f78', '#4a9d84', '#c98548', '#3c6fa0'],
    pine: ['#1f5a72', '#357f8c'], glass: '#ffdf86', flower: ['#ff9dbc', '#ffe08a', '#ffffff', '#9db4ff'],
    pumpkin: '#e88a3e', cream: '#fff3da', gold: '#ffd67a', mote: '#a8dcff',
    door: ['#3f5fae', '#a83f45', '#4a7f88', '#7a4a3c'], mushroom: ['#c04a58', '#5a74d0', '#8a5cc0'], water: '#4f86e8',
  },

  fire: { outer: '#ff7a34', mid: '#ffb63e', core: '#fff2b8', coolOuter: '#3f62ff', coolMid: '#7fc4ff', coolCore: '#f0fbff', light: '#ffbe7a', coolLight: '#86aaff' },

  // 每個座位一種代表色，最多 12 人
  players: ['#e8604c', '#3f8fd6', '#f2b33d', '#57ab66', '#9a6bd0', '#ef8a3c', '#35aba6', '#e678a8', '#7b8f3a', '#6a7fe0', '#b86a4a', '#8d93a5'],
  skin: ['#ffd9b8', '#f3bd93', '#d99a6c', '#a86f4b', '#ffe3cb', '#c9865a'],

  // 角色模型的資料夾，裡面的 manifest.json 列出有哪些檔案；沒有列到的用程式內建的村民
  models: './assets/models/',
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
