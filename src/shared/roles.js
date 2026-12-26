// 角色的唯一來源：代號、名稱、陣營、一句話能力。所有模組都從這裡讀。
// line 是畫面上唯一會出現的能力說明，最多 10 個字。
export const TEAMS = {
  village: { name: '村民' },
  wolf: { name: '狼人' },
  scapegoat: { name: '替罪羊' },
};

export const ROLES = {
  werewolf:   { name: '狼人',   team: 'wolf',      line: '認出同伴，別被抓到' },
  hushwolf:   { name: '噤聲狼', team: 'wolf',      line: '讓一個人閉嘴' },
  minion:     { name: '狼信徒', team: 'wolf',      line: '替狼人擋下懷疑' },
  seer:       { name: '占星師', team: 'village',   line: '看穿一個人' },
  thief:      { name: '夜賊',   team: 'village',   line: '偷走一個身分' },
  trickster:  { name: '織夢人', team: 'village',   line: '對調兩個人的身分' },
  drunk:      { name: '夢遊者', team: 'village',   line: '換到一個未知身分' },
  insomniac:  { name: '守夜人', team: 'village',   line: '天亮前確認自己' },
  twins:      { name: '雙燈人', team: 'village',   line: '認出你的兄弟' },
  hunter:     { name: '獵人',   team: 'village',   line: '出局時帶走一人' },
  villager:   { name: '村民',   team: 'village',   line: '找出狼人' },
  scapegoat:  { name: '替罪羊', team: 'scapegoat', line: '騙大家把你投出去' },
  bellringer: { name: '聽鐘人', team: 'village',   line: '聽出幾個身分被換過' },
  alchemist:  { name: '煉金師', team: 'village',   line: '驗兩人是否同陣營' },
  rooster:    { name: '報曉雞', team: 'village',   line: '天亮時揭開一張底牌' },
  mayor:      { name: '鎮長',   team: 'village',   line: '你的票算兩票' },
};

export const ROLE_IDS = Object.keys(ROLES);
