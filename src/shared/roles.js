// 角色的唯一來源：代號、名稱、陣營、一句話能力。所有模組都從這裡讀。
// 經典角色的名稱依 Richard 指定，和《一夜終極狼人》繁體中文版相同，請勿更改。
// line 是畫面上唯一會出現的能力說明，最多 10 個字。
export const TEAMS = {
  village: { name: '村民' },
  wolf: { name: '狼人' },
  scapegoat: { name: '皮匠' },
};

export const ROLES = {
  werewolf:   { name: '狼人',   team: 'wolf',      line: '認出同伴，別被抓到' },
  hushwolf:   { name: '噤聲狼', team: 'wolf',      line: '讓一個人閉嘴' },
  minion:     { name: '爪牙',   team: 'wolf',      line: '替狼人擋下懷疑' },
  seer:       { name: '預言家', team: 'village',   line: '看穿一個人' },
  thief:      { name: '強盜',   team: 'village',   line: '偷走一個身分' },
  trickster:  { name: '搗蛋鬼', team: 'village',   line: '對調兩個人的身分' },
  drunk:      { name: '酒鬼',   team: 'village',   line: '換到一個未知身分' },
  insomniac:  { name: '失眠者', team: 'village',   line: '天亮前確認自己' },
  twins:      { name: '守夜人', team: 'village',   line: '認出另一位守夜人' },
  hunter:     { name: '獵人',   team: 'village',   line: '出局時帶走一人' },
  villager:   { name: '村民',   team: 'village',   line: '找出狼人' },
  scapegoat:  { name: '皮匠',   team: 'scapegoat', line: '騙大家把你投出去' },
  bellringer: { name: '聽鐘人', team: 'village',   line: '聽出幾個身分被換過' },
  alchemist:  { name: '煉金師', team: 'village',   line: '驗兩人是否同陣營' },
  rooster:    { name: '報曉雞', team: 'village',   line: '天亮時揭開一張底牌' },
  witch:      { name: '女巫',   team: 'village',   line: '一瓶救人，一瓶毒人' },
  guard:      { name: '守衛',   team: 'village',   line: '每晚守住一個人' },
  mayor:      { name: '鎮長',   team: 'village',   line: '你的票算兩票' },
};

export const ROLE_IDS = Object.keys(ROLES);

// 房主可以自己輸入角色的稱呼，只影響顯示文字。沒填的用預設名稱。
export const MAX_ROLE_NAME = 6;
const DEFAULT_NAMES = Object.fromEntries(ROLE_IDS.map((id) => [id, ROLES[id].name]));
export const defaultRoleName = (id) => DEFAULT_NAMES[id];

export function cleanRoleNames(names) {
  const clean = {};
  for (const id of ROLE_IDS) {
    const name = typeof names?.[id] === 'string' ? [...names[id].trim()].slice(0, MAX_ROLE_NAME).join('') : '';
    if (name && name !== DEFAULT_NAMES[id]) clean[id] = name;
  }
  return clean;
}

export function setRoleNames(names) {
  const custom = cleanRoleNames(names);
  for (const id of ROLE_IDS) ROLES[id].name = custom[id] ?? DEFAULT_NAMES[id];
}
