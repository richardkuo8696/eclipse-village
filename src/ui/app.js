import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import qrcode from 'qrcode-generator';
import { openBook, identity, knownLines } from '../guide/index.js';
import { SWAP as REVEAL_SWAP } from '../shared/reveal.js';
import { EFFECTS, MOMENTS, cleanEffect } from '../shared/effects.js';
import { DEFAULT_MODE, MIN_PLAYERS, MODES } from '../engine/index.js';
import { claimText } from '../engine/speech.js';
import { MOONS } from '../shared/moons.js';
import { ROLES, ROLE_IDS, TEAMS, MAX_ROLE_NAME, defaultRoleName } from '../shared/roles.js';
import { html, Icon, Btn, Face, roleName } from './dom.js';
import { STAGE, lobbyLine, swapLine, outLine, whyLine, mineLine, killLine, outWhen, cineText, nightOrder, orderTip, deckInfo, deckLines } from './explain.js';

export function App(p) {
  const { state } = p;
  const phase = state.view?.phase ?? (state.room ? 'lobby' : 'home');
  const [sheet, setSheet] = useState(null);
  const [to, setTo] = useState(null); // 悄悄話的對象
  useEffect(() => setSheet((s) => (s === 'roles' ? s : null)), [phase]);
  useEffect(() => { p.scene.setCalm(!!sheet && sheet !== 'fx'); p.onSheet(!!sheet); p.dress(sheet === 'fx'); }, [sheet]);
  const votes = !!p.show?.votes && !p.killing; // 投票結果剛公布，還沒動手
  const x = { ...p, votes, phase, sheet, setSheet, to, setTo };
  return html`
    ${state.room && html`<${Tags} ...${x} />`}
    ${phase === 'home' && sheet !== 'fx' && html`<${Home} ...${x} />`}
    ${phase === 'lobby' && html`<${Lobby} ...${x} />`}
    ${state.view && html`<${Game} ...${x} />`}
    ${p.cine && html`<${Cine} key=${p.cine.id} name=${p.cine.name} text=${cineText(p.cine.name, state.view)} skip=${p.skip} />`}
    ${p.killing && html`<${Kill} key=${p.killing.n} ...${p.killing} text=${p.killing.text ?? killLine(p.killing, state.view, p.nameOf)} />`}
    ${sheet === 'chat' && html`<${Chat} ...${x} />`}
    ${sheet === 'fx' && html`<${Effects} ...${x} close=${() => setSheet(null)} />`}
    ${state.sound && phase === 'home' && html`<${Btn} name=${state.sound.on ? 'sound' : 'soundOff'} label="聲音" show size="sm" class="snd" onClick=${() => setSheet('sound')} />`}
    ${sheet === 'help' && html`<${Help} ...${x} close=${() => setSheet(null)} />`}
    ${sheet === 'sound' && html`<${Sound} ...${x} close=${() => setSheet(null)} />`}
    ${state.net?.error && html`<${Toast} text=${state.net.error} at=${state.net.at} />`}
    ${state.room && ['reconnecting', 'lost'].includes(state.net?.status) && html`<div class="offline" role="status">
      ${state.net.status === 'lost' ? html`<span>連不上房主</span><button type="button" onClick=${() => p.dispatch({ type: 'retry' })}>再試一次</button>` : html`<span>連線中斷，正在重新連線…</span>`}
    </div>`}
    ${state.net?.status === 'connecting' && html`<div class="wait" role="status" aria-label="連線中"><i></i></div>`}`;
}

function Toast({ text, at }) {
  const [on, set] = useState(true);
  useEffect(() => { set(true); const t = setTimeout(() => set(false), 5000); return () => clearTimeout(t); }, [text, at]);
  return on && html`<div class="toast" role="alert">${text}</div>`;
}

const SOLO_MINUTES = [5, 3];
/** 房間現在會玩的玩法。人數不合時開局會改用預設玩法，畫面照實顯示 */
function modeNow(id, n) {
  const m = MODES[id];
  return m && Math.max(n, MIN_PLAYERS) >= m.minPlayers && n <= m.maxPlayers ? id : DEFAULT_MODE;
}
/** 所有玩法，一個一格。n 是目前人數，不給就全部都能選 */
function Modes({ value, n = Infinity, pick }) {
  return html`<div class="tiles">${Object.entries(MODES).map(([id, m]) => {
    const few = Math.max(n, MIN_PLAYERS) < m.minPlayers;
    return html`<button type="button" class=${`tile wide ${value === id ? 'on' : ''}`} data-mode=${id} aria-pressed=${value === id} disabled=${few} onClick=${() => pick(id)}><b>${m.name}</b><small>${few ? `要 ${m.minPlayers} 人以上` : m.line}</small></button>`;
  })}</div>`;
}
/** 還沒玩完過第一局。鍵值由 src/app/main.js 寫入 */
function firstTime() {
  try { return localStorage.getItem('eclipse-village:lesson-done') === null; } catch { return true; }
}

// ── 過場 ───────────────────────────────────────────
/** 上下黑邊加大字。點一下就跳過，內容只跟階段有關 */
function Cine({ name, text, skip }) {
  return html`<div class=${`cine cine-${name}`} onClick=${skip}>
    <i class="bar"></i><i class="bar low"></i><i class="flash"></i>
    ${name === 'win' && html`<span class="petals" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => html`<i style=${`--x:${(i * 37) % 100};--d:${(i * 13) % 10};--r:${(i * 71) % 360}`}></i>`)}</span>`}
    ${text && html`<b aria-hidden="true">${[...text[0]].map((c, i) => html`<span style=${`--i:${i}`}>${c}</span>`)}</b><small>${text[1]}</small>`}
    ${name !== 'win' && skip && html`<em>點一下跳過</em>`}
  </div>`;
}

// ── 擊殺 ───────────────────────────────────────────
/** 畫面上的攻擊特效，和 src/scene/death.js 的動作對齊：0.9 秒命中。viewBox 的中心就是那個人 */
const FANGS = (y, s) => html`<g class=${s > 0 ? 'jaw up' : 'jaw low'}><path d=${`M-160 ${y - 400 * s}H160V${y - 14 * s}L128 ${y + 6 * s}L112 ${y - 16 * s}L84 ${y + 20 * s}L66 ${y - 12 * s}L34 ${y + 46 * s}L14 ${y - 8 * s}L0 ${y + 8 * s}L-14 ${y - 8 * s}L-34 ${y + 46 * s}L-66 ${y - 12 * s}L-84 ${y + 20 * s}L-112 ${y - 16 * s}L-128 ${y + 6 * s}L-160 ${y - 14 * s}Z`} /></g>`;
const ATTACK = {
  vote: html`<g class="blade"><path d="M-92 -120C10 -96 74 -22 96 96C40 20 -24 -40 -92 -120Z" /></g><path class="cut" d="M-170 -128Q6 -14 170 124Q-10 2 -170 -128Z" /><path class="cut late" d="M-150 -96Q10 6 150 128Q-4 18 -150 -96Z" />`,
  bite: html`<g class="eyes"><path d="M-46 -62L-16 -48L-40 -44Z" /><path d="M46 -62L16 -48L40 -44Z" /></g>${FANGS(-20, 1)}${FANGS(20, -1)}${[-26, 0, 26].map((x, i) => html`<path class="cut claw" style=${`--i:${i}`} d=${`M${x + 44} -92Q${x + 14} -6 ${x - 40} 92Q${x - 2} -2 ${x + 44} -92Z`} />`)}`,
  shot: html`<g class="scope"><circle r="34" /><path d="M0 -48V-22M0 48V22M-48 0H-22M48 0H22" /></g><path class="tracer" d="M-190 -34L4 -2L-190 -26Z" /><path class="star" d="M0 -58L9 -14L44 -40L18 -6L64 4L18 12L36 46L6 18L-6 60L-10 16L-46 36L-18 8L-60 -4L-18 -10L-36 -44L-8 -16Z" />`,
};
const KILLED = { vote: '處決', bite: '遇害', shot: '擊倒' };
function Kill({ kind, text }) {
  return html`<div class=${`kill kill-${kind}`} role="status" aria-label=${text.join('，')}>
    <i class="mood"></i><i class="lines"></i><svg viewBox="-100 -100 200 200" aria-hidden="true">${ATTACK[kind]}</svg><i class="flash"></i>
    <i class="bar"></i><i class="bar low"></i>
    <p><small>${text[0]}</small><b>${[...KILLED[kind]].map((c, i) => html`<span style=${`--i:${i}`}>${c}</span>`)}</b><small>${text[1]}</small></p>
  </div>`;
}

// ── 首頁 ───────────────────────────────────────────
function Home({ state, dispatch, setSheet }) {
  const invited = state.inviteCode;
  const [name, setName] = useState(state.profile?.name ?? '');
  const [joining, setJoining] = useState(false);
  const [code, setCode] = useState('');
  const [solo, setSolo] = useState(false);
  const who = name.trim() || '旅人';
  const first = firstTime();
  const go = (c) => c && dispatch({ type: 'join', name: who, code: c });
  /** 只留數字，打滿 4 位就直接進去 */
  const typed = (e) => { const c = e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4); setCode(c); if (c.length === 4) go(c); };
  const create = () => dispatch({ type: 'create', name: who });
  // 第一次玩直接開始教學局，之後先選玩法
  const playSolo = () => (first ? dispatch({ type: 'solo', name: name.trim(), minutes: 5 }) : setSolo(true));
  return html`<div class="home">
    <h1 class="logo" aria-label="月蝕村">${[...'月蝕村'].map((c, i) => html`<span style=${`--i:${i}`}>${c}</span>`)}</h1>
    <p class="tagline">找出藏在村裡的狼人</p>
    <div class="home-foot">
      ${joining
        ? html`<form class="code-in" onSubmit=${(e) => { e.preventDefault(); go(code); }}>
            <button type="button" class="mini" aria-label="返回" onClick=${() => setJoining(false)}><${Icon} name="close" /></button>
            <input autofocus value=${code} onInput=${typed} inputmode="numeric" placeholder="4 位數字" aria-label="4 位數房號" autocomplete="off" maxlength="4" />
            <button class="mini go" aria-label="進村"><${Icon} name="door" /></button>
          </form>`
        : html`<label class="name-in"><${Icon} name="person" /><input value=${name} onInput=${(e) => setName(e.target.value)} placeholder="你的名字" aria-label="你的名字" maxlength="8" autocomplete="nickname" /></label>
          <div class="row">
            ${invited
              ? html`<${Btn} name="fire" label="開房間" sub="自己當房主" show size="lg" guide="create" onClick=${create} />
                <${Btn} name="door" label="加入" sub=${`朋友的房間 ${invited}`} show size="xl" class="main" guide="join" onClick=${() => go(invited)} />
                <${Btn} name="play" label="自己玩" sub="和電腦玩" show size="lg" guide="solo" onClick=${playSolo} />`
              : html`${!first && html`<${Btn} name="play" label="自己玩" sub="和電腦玩" show size="lg" guide="solo" onClick=${playSolo} />`}
                <${Btn} name="fire" label="開房間" sub="找朋友來玩" show size=${first ? 'lg' : 'xl'} class=${first ? '' : 'main'} guide="create" onClick=${create} />
                ${first && html`<${Btn} name="play" label="自己玩" sub="第一次玩，從這裡開始" show size="xl" class="main pulse" guide="solo" onClick=${playSolo} />`}
                <${Btn} name="door" label="加入" sub="輸入房號" show size="lg" guide="join" onClick=${() => setJoining(true)} />`}
          </div>
          ${invited && html`<button type="button" class="other-code" onClick=${() => setJoining(true)}>輸入別的房號</button>`}`}
    </div>
    <${Btn} name="help" label="怎麼玩" show class="corner" size="sm" guide="guide" onClick=${() => setSheet('help')} />
    ${!first && html`<${Btn} name="star" label="特效" show class="corner left" size="sm" onClick=${() => setSheet('fx')} />`}
    ${solo && html`<${Solo} state=${state} dispatch=${dispatch} name=${name.trim()} close=${() => setSolo(false)} />`}
  </div>`;
}

/** 自己玩：上面選玩法，下面按討論時間就開始 */
function Solo({ state, dispatch, name, close }) {
  const saved = state.profile ?? {};
  const [mode, setMode] = useState(Object.hasOwn(MODES, saved.mode ?? '') ? saved.mode : DEFAULT_MODE);
  const start = (minutes) => dispatch({ type: 'solo', name, mode, ...(minutes && { minutes }) });
  return html`<${Sheet} label="自己玩" close=${close} class="setup modes solo-setup">
    <h3>選玩法</h3>
    <${Modes} value=${mode} pick=${setMode} />
    <div class="solo-go">
      <h3>${mode === 'blitz' ? '討論 1 分鐘' : '討論多久？按了就開始'}</h3>
      ${mode === 'blitz'
        ? html`<button type="button" class="start" data-guide="solo-5" onClick=${() => start()}><${Icon} name="play" />開始</button>`
        : html`<div class="pair">${SOLO_MINUTES.map((n) => html`<button type="button" class="start" data-guide=${`solo-${n}`} onClick=${() => start(n)}><${Icon} name="play" />${n} 分鐘</button>`)}</div>`}
    </div>
  </${Sheet}>`;
}

// ── 等人 ───────────────────────────────────────────
function Lobby({ state, dispatch, sheet, setSheet, scene, kick, setKick }) {
  const { room } = state;
  const bot = room.players.find((p) => p.id === kick);
  const host = room.hostId === room.me;
  const enough = room.players.length >= 3;
  const mode = MODES[modeNow(room.mode, room.players.length)];
  const invite = async () => {
    if (matchMedia('(pointer: coarse)').matches && navigator.share && !room.together) {
      try { await navigator.share({ title: '月蝕村', url: room.invite }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    setSheet('invite');
  };
  return html`
    <header class="head lobby"><div class="bar">
      <${Btn} name="close" label="離開" show size="tab" onClick=${() => dispatch({ type: 'leave' })} />
      <div class="room-head">
        ${room.code && html`<button type="button" class="code" onClick=${() => setSheet('invite')} aria-label=${`房號 ${room.code}，開啟邀請`}>${room.code}</button>`}
        ${host
          ? html`<button type="button" class="mode-now" aria-label=${`玩法：${mode.name}，點一下更換`} onClick=${() => setSheet('mode')}><span>玩法</span><b>${mode.name}</b><em>更換</em></button>`
          : html`<p class="mode-now"><span>玩法</span><b>${mode.name}</b></p>`}
      </div>
      ${host ? html`<${Btn} name="gear" label="設定" show size="tab" onClick=${() => setSheet('setup')} />` : html`<span></span>`}
    </div></header>
    <${Console}>
      ${bot
        ? html`<${Line} text=${[bot.name, '這是電腦玩家']} /><div class="acts">
            <${Btn} name="check" label="留下" show onClick=${() => setKick(null)} />
            <${Btn} name="close" label="移除" show class="main" onClick=${() => { dispatch({ type: 'removeBot', id: bot.id }); setKick(null); }} />
          </div>`
        : html`<div class="tabs">
            ${host && html`<${Btn} name="chat" label="聊天" show size="tab" guide="chat" onClick=${() => setSheet('chat')} />`}
            ${host && enough && html`<${Mic} state=${state} dispatch=${dispatch} size="tab" show />`}
            <${Cam} state=${state} dispatch=${dispatch} />
            <${Btn} name="star" label="特效" show size="tab" onClick=${() => setSheet('fx')} />
            <${Btn} name=${state.sound?.on ? 'sound' : 'soundOff'} label="聲音" show size="tab" onClick=${() => setSheet('sound')} />
          </div>
          <${Line} text=${lobbyLine(room)} />
          <div class="acts">
            <${Btn} name="invite" label="邀請" show guide="invite" onClick=${invite} />
            ${host
              ? enough
                ? html`<${Btn} name="play" label="開始" show class="main pulse" guide="start" onClick=${() => dispatch({ type: 'start' })} />`
                : html`<${Btn} name="bot" label="加電腦" show class="main" onClick=${() => dispatch({ type: 'addBot' })} />`
              : html`<${Btn} name="chat" label="說話" show class="main" guide="chat" onClick=${() => setSheet('chat')} />`}
            ${host && enough
              ? html`<${Btn} name="bot" label="加電腦" show onClick=${() => dispatch({ type: 'addBot' })} />`
              : html`<${Mic} state=${state} dispatch=${dispatch} show />`}
          </div>`}
    </${Console}>
    ${sheet === 'invite' && html`<${Invite} room=${room} close=${() => setSheet(null)} />`}
    ${sheet === 'mode' && host && html`<${Sheet} label="選玩法" close=${() => setSheet(null)} class="setup modes">
      <h3>選玩法<small>點一個就換好</small></h3>
      <${Modes} value=${mode.id} n=${room.players.length} pick=${(id) => { dispatch({ type: 'settings', mode: id }); setSheet(null); }} />
    </${Sheet}>`}
    ${sheet === 'setup' && html`<${Setup} room=${room} dispatch=${dispatch} close=${() => setSheet(null)} />`}`;
}

function Mic({ state, dispatch, size = '', show, off }) {
  const { mic, denied } = state.voice;
  return html`<${Btn} name=${mic && !off ? 'mic' : 'micOff'} label=${denied ? '麥克風被擋住了' : off ? '不能說話' : mic ? '通話中' : '開麥克風'} show=${show} size=${size} on=${mic && !off} class=${denied ? 'denied' : ''} disabled=${off}
    guide="mic" style=${`--lv:${state.voice.levels[state.view?.me.id ?? state.room.me] ?? 0}`} onClick=${() => dispatch({ type: 'mic', on: !mic })} />`;
}
function Cam({ state, dispatch }) {
  const v = state.video;
  if (!v || !state.room?.code) return null;
  return html`<${Btn} name=${v.active ? 'camera' : 'cameraOff'} label="鏡頭" show size="tab" on=${v.active} class=${v.denied ? 'denied' : ''} guide="camera" onClick=${() => dispatch({ type: 'camera', on: !v.active })} />
    ${v.active && matchMedia('(pointer: coarse)').matches && html`<${Btn} name="flip" label="翻轉" show size="tab" onClick=${() => dispatch({ type: 'flipCamera' })} />`}`;
}

function Sheet({ label, close, children, class: cls = '' }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && close();
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, []);
  return html`<div class="shade" onClick=${close}></div>
    <section class=${`sheet ${cls}`} role="dialog" aria-label=${label}>
      <button type="button" class="mini x" aria-label="關閉" onClick=${close}><${Icon} name="close" /></button>${children}
    </section>`;
}

/** 每種特效的小圖，形狀和 src/scene/fx.js 一樣 */
const FX_ART = {
  moon: 'M30 5a19 19 0 1 0 13 30A17 17 0 0 1 30 5Z',
  sakura: 'M24 44C10 34 8 18 17 6l7 6 7-6c9 12 7 28-7 38Z',
  flame: 'M25 3c2 12 15 16 15 28a16 14 0 0 1-32 0c0-7 5-10 6-16 4 3 5 6 5 9 5-6 7-12 6-21Z',
  bolt: 'M29 2 10 27h11l-4 19 21-27H26Z',
  ice: 'M21 2h6v9l6-5 4 5-10 8v2l2-1 11-4 2 6-8 3 8 3-2 6-11-4-2-1v2l10 8-4 5-6-5v9h-6v-9l-6 5-4-5 10-8v-2l-2 1-11 4-2-6 8-3-8-3 2-6 11 4 2 1v-2l-10-8 4-5 6 5Z',
  butterfly: 'M24 17C20 6 6 4 4 11s4 14 12 15c-8 2-9 14-2 17 6 2 9-6 10-11 1 5 4 13 10 11 7-3 6-15-2-17 8-1 14-8 12-15S28 6 24 17Z',
  star: 'M24 2q3 19 22 22-19 3-22 22-3-19-22-22Q21 21 24 2Z',
  feather: 'M41 4C18 4 8 18 11 34L5 44l3 2 6-10c16 1 27-9 27-32ZM15 33 32 14',
};
/** 挑自己的特效。點一種就換好，人物馬上演給你看 */
function Effects({ state, dispatch, close, tryFx }) {
  const mine = cleanEffect(state.profile?.fx);
  const [moment, setMoment] = useState('arrive');
  const show = (m) => { setMoment(m); tryFx(m); };
  return html`<${Sheet} label="我的特效" close=${close} class="setup fx">
    <h3>我的特效<small>大家都看得到，和身分無關</small></h3>
    <div class="fx-list">${Object.entries(EFFECTS).map(([id, e]) => html`<button type="button" class=${`tile ${mine === id ? 'on' : ''}`} data-fx=${id} aria-pressed=${mine === id} onClick=${() => { dispatch({ type: 'effect', id }); setTimeout(() => tryFx(moment)); }}>
      <svg viewBox="0 0 48 48" aria-hidden="true"><path d=${FX_ART[id]} fill=${e.colors[1]} stroke=${e.colors[0]} stroke-width="2.5" stroke-linejoin="round" /></svg><b>${e.name}</b></button>`)}</div>
    <p class="tip">會在這些時候出現，點一下看看</p>
    <div class="fx-when" role="group" aria-label="試看">${Object.entries(MOMENTS).map(([id, m]) => html`<button type="button" class=${moment === id ? 'on' : ''} aria-pressed=${moment === id} onClick=${() => show(id)}>${m.name}</button>`)}</div>
  </${Sheet}>`;
}

/** 怎麼玩：兩段教學動畫、動手練習、圖示說明 */
const LESSONS = [
  ['calm', '教學動畫', '只有一夜的玩法', (p) => p.dispatch({ type: 'intro', mode: 'short' })],
  ['werewolf', '教學動畫', `${MODES.long.name}，玩好幾夜`, (p) => p.dispatch({ type: 'intro', mode: 'long' })],
  ['tap', '動手練習', '跟著手指點一次', (p) => p.dispatch({ type: 'guide' })],
  ['help', '圖示說明', '角色和按鈕的意思', (p) => openBook({ mount: p.over })],
];
function Help(p) {
  return html`<${Sheet} label="怎麼玩" close=${p.close} class="setup">
    <h3>怎麼玩</h3>
    <div class="tiles">${LESSONS.map(([pic, title, line, open]) => html`<button type="button" class="tile" onClick=${() => { p.close(); open(p); }}><${Icon} name=${pic} /><b>${title}</b><small>${line}</small></button>`)}</div>
  </${Sheet}>`;
}

/** 聲音設定，只影響這台裝置 */
function Sound({ state, dispatch, close }) {
  const s = state.sound;
  const set = (patch) => dispatch({ type: 'sound', ...patch });
  return html`<${Sheet} label="聲音" close=${close} class="setup">
    <h3>聲音${state.room?.together && html`<small>同桌玩時，音樂和旁白由房主的裝置播放</small>`}</h3>
    <div class="pair">
      ${[['musicOn', s.on && s.musicOn, 'music', 'musicOff', '背景音樂'], ['on', s.on, 'sound', 'soundOff', '全部聲音']].map(([k, on, yes, no, t]) => html`<button type="button" class=${`tile ${on ? 'on' : ''}`} aria-pressed=${on} onClick=${() => set(k === 'musicOn' && !on ? { on: true, musicOn: true } : { [k]: !on })}><${Icon} name=${on ? yes : no} /><b>${t}</b><small>${on ? '開著，點一下關掉' : '關著，點一下打開'}</small></button>`)}
    </div>
    <div class="vols">${[['music', '音樂'], ['sfx', '音效'], ['voice', '旁白']].map(([k, t]) => html`<label><b>${t}</b><input type="range" min="0" max="1" step="0.05" value=${s[k]} disabled=${!s.on || (k === 'music' && !s.musicOn)} onInput=${(e) => set({ [k]: +e.target.value })} /></label>`)}</div>
  </${Sheet}>`;
}

function Invite({ room, close }) {
  const [ok, setOk] = useState(false);
  const qr = useMemo(() => { const q = qrcode(0, 'M'); q.addData(room.invite); q.make(); return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); }, [room.invite]);
  const copy = async () => { try { await navigator.clipboard.writeText(room.invite); setOk(true); setTimeout(() => setOk(false), 1800); } catch { /* 可手動輸入房號 */ } };
  return html`<${Sheet} label="邀請朋友" close=${close} class="invite">
    <p class="tip">讓朋友用手機掃描，或把連結傳給他們</p>
    <div class="qr" role="img" aria-label="掃描加入" dangerouslySetInnerHTML=${{ __html: qr }}></div>
    <strong class="big-code">${room.code}</strong>
    <${Btn} name=${ok ? 'check' : 'invite'} label=${ok ? '已複製' : '複製連結'} show class="main" onClick=${copy} />
  </${Sheet}>`;
}

/** 房主自訂角色稱呼。離開欄位時整份送出，空白就是原本的名稱 */
function Names({ room, dispatch, back }) {
  const [names, set] = useState(room.roleNames ?? {});
  const save = () => dispatch({ type: 'roleNames', names });
  return html`<div class="names">
    ${ROLE_IDS.map((id) => html`<label><${Icon} name=${id} /><input value=${names[id] ?? ''} placeholder=${defaultRoleName(id)} maxlength=${MAX_ROLE_NAME} autocomplete="off" aria-label=${`${defaultRoleName(id)}的稱呼`} onInput=${(e) => set({ ...names, [id]: e.target.value })} onBlur=${save} /></label>`)}
  </div>
  <${Btn} name="check" label="完成" show class="main center" onClick=${() => { save(); back(); }} />`;
}

function Setup({ room, dispatch, close }) {
  const [naming, setNaming] = useState(false);
  const n = room.players.length;
  const set = (patch) => dispatch({ type: 'settings', mode: room.mode, moon: room.moon, together: room.together, ...patch });
  if (naming) return html`<${Sheet} label="角色稱呼" close=${close} class="setup"><${Names} room=${room} dispatch=${dispatch} back=${() => setNaming(false)} /></${Sheet}>`;
  return html`<${Sheet} label="設定" close=${close} class="setup">
    <div class="pair">
      ${[[true, 'table', '同桌', '坐在一起，各拿手機'], [false, 'apart', '遠端', '各在各家，用語音聊']].map(([v, i, t, d]) => html`<button type="button" class=${`tile ${!!room.together === v ? 'on' : ''}`} aria-pressed=${!!room.together === v} onClick=${() => set({ together: v })}><${Icon} name=${i} /><b>${t}</b><small>${d}</small></button>`)}
    </div>
    <h3>玩法<small>${n < MIN_PLAYERS ? '可以先選，滿 3 人就能開始' : ''}</small></h3>
    <${Modes} value=${modeNow(room.mode, n)} n=${n} pick=${(mode) => set({ mode })} />
    <h3>今晚的月亮<small>${MOONS[room.moon]?.line ?? '每一局隨機出現不同的事'}</small></h3>
    <div class="moons">
      ${['random', ...Object.keys(MOONS)].map((id) => { const m = MOONS[id]; return html`<button type="button" class=${`tile ${room.moon === id ? 'on' : ''}`} aria-pressed=${room.moon === id} disabled=${m && Math.max(n, MIN_PLAYERS) < m.minPlayers} onClick=${() => set({ moon: id })}><${Icon} name=${m ? id : 'dice'} /><b>${m?.name ?? '隨機'}</b>${m && Math.max(n, MIN_PLAYERS) < m.minPlayers && html`<small>要 ${m.minPlayers} 人以上</small>`}</button>`; })}
    </div>
    <button type="button" class="tile row-tile" onClick=${() => setNaming(true)}><${Icon} name="person" /><b>改角色稱呼</b></button>
  </${Sheet}>`;
}

const SWAP_MS = REVEAL_SWAP * 1000;

// ── 頭上的名牌、視訊、對話泡泡 ─────────────────────
function Tags({ state, scene, act, phase, seen, down, votes }) {
  const v = state.view;
  const list = v?.players ?? state.room.players;
  const me = v?.me.id ?? state.room.me;
  const host = state.room.hostId;
  const box = useRef();
  useLayoutEffect(() => {
    const place = () => {
      const all = [];
      for (const el of box.current?.children ?? []) {
        const a = scene.headOf(el.dataset.id);
        el.style.visibility = a && !scene.flying ? 'visible' : 'hidden';
        if (!a) continue;
        const s = Math.max(0.8, Math.min(1.1, a.r / 30));
        const box = el.firstElementChild;
        all.push({ el, s, x: a.x, y: a.y, w: box.offsetWidth * s, h: box.offsetHeight * s, gone: el.classList.contains('gone') });
      }
      // 站在前面的人先放好，後面的人名牌被擋到就往上讓一點。出局的人排最後
      all.sort((p, q) => p.gone - q.gone || q.y - p.y);
      const put = [];
      for (const t of all) {
        const half = t.w / 2 + 4;
        t.x = Math.max(half, Math.min(innerWidth - half, t.x));
        t.y = Math.max(t.y, t.h + 4); // 不會跑出畫面上緣
        const from = t.y;
        for (const o of put) {
          const hit = Math.abs(t.x - o.x) < (t.w + o.w) / 2 + 2 && t.y > o.y - o.h - 2 && t.y - t.h < o.y + 2;
          if (hit && from - (o.y - o.h - 3) < 54) t.y = Math.max(t.h + 4, o.y - o.h - 3);
        }
        put.push(t);
        t.el.style.transform = `translate(${t.x}px, ${t.y}px)`;
        t.el.style.zIndex = Math.round(from) + (t.el.classList.contains('heal') ? 2000 : t.gone ? 0 : 1000);
        t.el.style.setProperty('--s', t.s);
      }
    };
    place();
    return scene.onFrame(place);
  }, [scene]);
  const log = v?.log ?? state.lobbyLog;
  const audience = v?.comms?.audience;
  const [, tick] = useState(0);
  useEffect(() => { const t = setInterval(() => tick((n) => n + 1), 1000); return () => clearInterval(t); }, []);
  const crowd = innerWidth < 700 || innerHeight <= 500 ? 1 : 3; // 同時最多幾個泡泡，小螢幕只留最新的
  const faces = useFaces(v, act);
  const roster = phase === 'result' && act >= 2 && useRoster(list.length);
  return html`<div class=${`tags ${roster ? 'away' : ''}`} ref=${box}>${list.map((p) => {
    const last = log.findLast?.((l) => l.from === p.id && ['say', 'clip', 'claim', undefined].includes(l.kind));
    const fresh = last && log.filter((l) => l.from).slice(-crowd).includes(last) && performance.now() - (seen.get(last.id) ?? 0) < 4200 + (last.text?.length ?? 12) * 90;
    const stream = p.id === me ? state.video?.self : state.video?.streams?.[p.id];
    const far = audience && p.id !== me && phase === 'day' && !audience.includes(p.id);
    const talk = (state.voice.levels[p.id] ?? 0) > 0.12;
    const gone = down(p);
    // 女巫：藥水寫在名牌上，人擠在一起時也不會看成隔壁的人。同桌時旁人看得到，所以不寫
    const q = phase === 'night' && !state.room.together && v.prompt?.ability === 'potion' && !v.prompt.done && v.prompt.targets.includes(`p:${p.id}`) ? v.prompt : null;
    const potion = q && (q.heal && q.victim === `p:${p.id}` ? 'heal' : 'poison');
    // 查過的人、同伴，或出局後看到的身分。同桌時旁人看得到畫面，所以不寫，改在「我是誰」裡看
    const secret = !gone && p.id !== me && !state.room.together && (v?.me.out && p.known ? roleName(p.known) : p.side ? (p.side === 'wolf' ? '狼人' : '好人') : p.known && ROLES[p.known]?.team === 'wolf' ? '同伴' : null);
    const note = gone ? `出局・${roleName(p.out.role)}` : secret ?? (p.claim && phase !== 'night' ? `自稱${roleName(p.claim)}` : null);
    return html`<div class=${`tag ${p.id === me ? 'me' : ''} ${far ? 'far' : ''} ${talk ? 'talk' : ''} ${p.connected === false ? 'lost' : ''} ${gone ? 'gone' : ''} ${potion ?? ''}`} data-id=${p.id} key=${p.id}>
      <div class="stack">
        ${fresh && !['result', 'night', ...(crowd < 2 ? ['vote'] : [])].includes(phase) && html`<div class="bub"><b style=${`--c:${scene.colorOf(p.id)}`}>${p.id === me ? '你' : p.name}</b>${last.kind === 'clip' ? html`<${Icon} name="mic" />` : lineText(last, list)}</div>`}
        ${stream && phase !== 'night' && html`<${Cast} stream=${stream} />`}
        ${phase === 'result' && act >= 2 && html`<div class="fate"><${Face} role=${faces[p.id]} key=${faces[p.id]} class=${act >= 3 ? `team-${ROLES[faces[p.id]]?.team}` : ''} />${faces[p.id] && html`<i class="cap">${roleName(faces[p.id])}</i>`}${act >= 3 && v.result.scores?.[p.id] ? html`<em><${Icon} name="star" />${v.result.scores[p.id]}</em>` : null}</div>`}
        <div class="nm" style=${`--c:${scene.colorOf(p.id)}`}>
          <span>${potion && html`<${Icon} name=${potion} />`}${potion === 'heal' ? `救${p.name}` : p.id === me ? '你' : p.name}${p.id === host && phase === 'lobby' ? html`<${Icon} name="fire" />` : null}${!gone && phase !== 'result' && p.silenced ? html`<${Icon} name="micOff" />` : null}${!gone && phase !== 'result' && p.lanterns > 0 ? html`<em><${Icon} name="lantern" />${p.lanterns}</em>` : null}${(phase === 'vote' && p.voted) || (phase === 'day' && p.ready) ? html`<${Icon} name="check" />` : null}</span>
          ${phase !== 'result' && note && html`<small class=${gone ? 'dead' : secret ? 'know' : ''}>${note}</small>`}
        </div>
      </div>
    </div>`;
  })}</div>
  ${v && html`<${Lines} v=${v} act=${act} scene=${scene} votes=${votes} />`}`;
}

function Cast({ stream }) {
  const r = useRef();
  useEffect(() => { if (r.current && r.current.srcObject !== stream) { r.current.srcObject = stream; r.current.play?.().catch(() => {}); } }, [stream]);
  return html`<video class="cast" ref=${r} muted playsinline autoplay></video>`;
}

/** 結果揭曉時，現在演到第幾次交換 */
function useSwapStep(act, total) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (act < 2) { setStep(0); return undefined; }
    if (act >= 3) { setStep(total); return undefined; }
    const t = setInterval(() => setStep((s) => Math.min(total, s + 1)), SWAP_MS);
    return () => clearInterval(t);
  }, [act, total]);
  return step;
}

/** 結果階段：先還原成一開始的身分，再一次一次換回真相 */
function useFaces(v, act) {
  const r = v?.phase === 'result' ? v.result : null;
  const frames = useMemo(() => {
    if (!r) return [{}];
    const cur = {};
    for (const [id, role] of Object.entries(r.final)) cur[`p:${id}`] = role;
    (r.pool ?? []).forEach((role, i) => { cur[`c:${i}`] = role; });
    const key = (t) => (/^[pc]:/.test(t) ? t : `p:${t}`);
    const out = [{ ...cur }];
    for (const s of [...(r.swaps ?? [])].reverse()) { const a = key(s.a); const b = key(s.b); [cur[a], cur[b]] = [cur[b], cur[a]]; out.unshift({ ...cur }); }
    return out.map((o) => Object.fromEntries(Object.entries(o).filter(([k]) => k[0] === 'p').map(([k, x]) => [k.slice(2), x])));
  }, [r && JSON.stringify([r.final, r.swaps])]);
  const step = useSwapStep(act, frames.length - 1);
  return !r || act < 2 ? {} : frames[Math.min(step, frames.length - 1)];
}

/** 白天指著誰、投票投給誰：人物之間的虛線 */
function Lines({ v, act, scene, votes }) {
  const g = useRef();
  const links = votes ? Object.entries(v.long.vote.votes) : v.phase === 'result' && act < 3 && !v.long ? Object.entries(v.result.votes ?? {}) : v.phase === 'day' ? v.players.filter((p) => p.point).map((p) => [p.id, p.point]) : [];
  useLayoutEffect(() => scene.onFrame(() => {
    for (const el of g.current?.children ?? []) {
      const a = scene.anchorOf(`p:${el.dataset.a}`);
      const b = el.dataset.b === 'peace' ? scene.anchorOf('peace') : scene.anchorOf(`p:${el.dataset.b}`);
      if (!a || !b || scene.flying) { el.setAttribute('d', ''); continue; }
      const dx = b.x - a.x; const dy = b.y - a.y; const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(0.4, (b.r * 0.9) / d);
      const ex = b.x - dx * k; const ey = b.y - dy * k;
      el.setAttribute('d', `M${a.x} ${a.y} Q${(a.x + ex) / 2 - dy * 0.16} ${(a.y + ey) / 2 + dx * 0.16 - 14} ${ex} ${ey}`);
    }
  }), [scene]);
  return html`<svg class="lines" aria-hidden="true"><defs><marker id="ev-tip" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M1 1L9 5L1 9z" /></marker></defs>
    <g ref=${g}>${links.map(([a, b]) => { const t = String(Array.isArray(b) ? b[0] : b).replace(/^p:/, ''); return html`<path key=${a} data-a=${a} data-b=${t} style=${`stroke:${scene.colorOf(a)}`} marker-end="url(#ev-tip)" />`; })}</g></svg>`;
}

// ── 遊戲中 ─────────────────────────────────────────
function Game(p) {
  const { state, dispatch, send, phase, setSheet, act, peeking, scene } = p;
  const v = state.view;
  const me = v.players.find((q) => q.id === v.me.id) ?? {};
  const hush = v.comms && !v.comms.canVoice;
  const together = !!state.room.together;
  // 同桌時大家直接用嘴巴說，沒有「告訴大家」按鈕
  const step = together && phase === 'day' && !v.me.out ? { ...p.step, lines: ['大家輪流說說自己知道的事。說完按「去投票」'] } : p.step;
  const quiet = p.card || p.cine || p.show;
  const ghost = !!v.me.out && !(p.show?.news.has(v.me.id)); // 出局後繼續看
  const live = phase !== 'result' && !quiet;
  const counting = live && ['night', 'day', 'vote'].includes(phase); // 公布票數時不顯示，免得數字先洩漏結果
  const busy = v.prompt?.targets.length > 0; // 正在選人，出局的人的按鈕縮小
  const rush = ghost && v.long.canRush && v.prompt?.ability !== 'shoot';
  if (v.long?.rush && phase !== 'result') return html`<${Console}><${Line} text=${['快轉到結局', '馬上就好']} /></${Console}>`;
  const skip = phase === 'vote' ? !ghost && v.prompt?.targets.includes('peace') : phase !== 'day' && v.prompt?.canSkip && v.prompt.ability !== 'look';
  const talking = (phase === 'day' || ghost) && live;
  return html`
    ${phase !== 'result' && html`<header class=${`head ${p.killing ? 'away' : ''}`}>
      <div class="bar">
        ${quiet ? html`<span></span>` : together
          ? html`<${Who} hold=${p.hold} />`
          : html`<button type="button" class="chip-me" aria-label=${`你是${roleName(v.me.role)}，點一下看說明`} onClick=${() => p.hold(!peeking)}><${Face} role=${v.me.role} /><span><small>你是</small><b>${roleName(v.me.role)}</b></span></button>`}
        <${Clock} v=${v} />
        <${Btn} name="menu" label="選單" show size="tab" guide="menu" onClick=${() => setSheet('menu')} />
      </div>
      ${counting && html`<div class="facts"><${DeckPill} v=${v} open=${() => setSheet('deck')} />
        <button type="button" class="fact" aria-label="夜晚順序" data-guide="order" onClick=${() => setSheet('order')}><${Icon} name="sleep" /><b>夜晚順序</b></button></div>`}
    </header>`}
    ${p.votes && html`<${Console}><${Line} text=${['大家投給誰？', '每個人都走到自己投的人身邊']} /></${Console}>`}
    ${live && html`<${Console} skip=${skip}>
      ${phase === 'day' && p.talkTo ? html`<${TalkTo} ...${p} v=${v} />` : html`
        ${talking && html`<${Feed} v=${v} together=${together} open=${() => setSheet('chat')} />`}
        ${p.waiting ? html`<${Line} text=${['等大家看完', v.next?.waiting ? `還有 ${v.next.waiting} 人` : '等一下會自動繼續']} />` : html`<${Banner} step=${step} together=${together} />`}
        ${phase === 'day' && !ghost && html`<${DayDock} ...${p} v=${v} me=${me} hush=${hush} say=${together ? null : step.say} />`}
        ${rush && html`<div class="acts"><${Btn} name="play" label="看結局" sub=${busy ? null : '不等了，直接看誰贏'} show class=${busy ? '' : 'main'} guide="rush" onClick=${() => send({ type: 'rush' })} /></div>`}`}
    </${Console}>`}
    ${p.card && p.deckFirst && html`<${DeckCard} v=${v} next=${p.seeDeck} />`}
    ${p.card && !p.deckFirst && html`<${Card} ...${p} v=${v} step=${step} together=${together} />`}
    ${phase === 'result' && html`<${Result} ...${p} />`}
    ${peeking && !p.card && html`${!together && html`<div class="shade" onClick=${() => p.hold(false)}></div>`}<div class="peek info" onClick=${() => !together && p.hold(false)}>
      <${Identity} v=${v} />
      ${together && step?.headline === 'secret' && step.secret ? html`<h4>現在要做</h4><${Secret} s=${step.secret} nameOf=${p.nameOf} scene=${scene} />` : html`<h4>你知道的事</h4><${Secret} s=${{ title: '', lines: knownLines(v).length ? knownLines(v) : ['還沒有查到線索'] }} nameOf=${p.nameOf} scene=${scene} />`}
      ${!together && html`<button type="button" class="go">關上</button>`}</div>`}
    ${p.sheet === 'deck' && html`<${Sheet} label="這局的角色" close=${() => setSheet(null)} class="setup deck">
      <h3>這局的角色</h3>${deckLines(v).map((t) => html`<p class="tip">${t}</p>`)}<${DeckList} v=${v} />
    </${Sheet}>`}
    ${p.sheet === 'menu' && html`<${Menu} ...${p} together=${together} close=${() => setSheet(null)} />`}
    ${p.sheet === 'order' && html`<${Order} v=${v} close=${() => setSheet(null)} />`}
    ${p.sheet === 'roles' && html`<${Book} v=${v} over=${p.over} scene=${scene} close=${() => setSheet(null)} />`}`;
}
/** 下面的操作區：說明在上，按鈕在下。skip 是「跳過」「不投人」的位置，按鈕本身由 picker 放 */
const Console = ({ children, skip }) => html`<section class=${`console ${skip ? 'has-skip' : ''}`}>${children}</section>`;
/** 第一行要做什麼，第二行補充。own 是只和自己有關的內容，用金色 */
const Line = ({ text, own }) => html`<p class="guide-line" role="status"><b>${text[0]}</b>${text[1] && html`<small class=${own ? 'mine' : ''}>${text[1]}</small>`}</p>`;

/** 進行中的一句話。自己玩和遠端直接寫出自己的任務；同桌時只寫公開的部分 */
function Banner({ step, together }) {
  const { secret } = step;
  const title = step.title.replace(/^(討論|投票)：/, ''); // 階段名稱上面已經有了
  if (step.headline === 'secret' && secret) return html`<${Line} text=${together ? [title, '按住「我是誰」，看你要做什麼'] : [secret.title, secret.lines[0]]} />`;
  const own = !together && secret ? (secret.lines.length ? secret.lines : [secret.title]).slice(0, 2).join('。') : '';
  return html`<${Line} text=${[title, own || step.lines[0]]} own=${!!own} />`;
}

/** 白天最大的按鈕永遠是下一步：先「告訴大家」，說過了就「去投票」 */
function DayDock({ state, dispatch, send, v, me, hush, say }) {
  const ready = v.players.filter((q) => q.ready).length;
  const all = v.players.filter((q) => !q.out).length;
  return html`<div class="acts">
    ${state.room.code && html`<${Mic} state=${state} dispatch=${dispatch} show off=${hush} />`}
    ${say && html`<${Btn} key="tell" name="voice" label="告訴大家" sub=${`「${say.text.replace(/。$/, '')}」`} show class="main tell pulse" guide="tell" onClick=${() => send(say.action)} />`}
    <${Btn} key="vote" name="check" label=${me.ready ? `等大家 ${ready}/${all}` : '去投票'} show on=${!!me.ready} class=${say ? 'yes' : me.ready ? 'main' : 'main pulse'} guide="ready" onClick=${() => send({ type: 'ready' })} />
  </div>`;
}

/** 走到一個人身邊後可以做的事 */
function TalkTo({ v, talkTo, talk, send, setSheet, nameOf, setTo }) {
  const name = nameOf(talkTo);
  return html`<${Line} text=${[`你走到${name}身邊`, '想對他說什麼？']} /><div class="acts">
    <${Btn} name="close" label="先不要" show onClick=${() => talk(null)} />
    ${v.comms?.whispersLeft > 0 && (v.comms.audience ?? []).includes(talkTo) && html`<${Btn} name="whisper" label="說悄悄話" show onClick=${() => { setTo(talkTo); setSheet('chat'); talk(null); }} />`}
    <${Btn} name="chat" label="問他是誰" show class="main" disabled=${v.comms && !v.comms.canText} onClick=${() => { send({ type: 'say', text: `${name}，你是什麼身分？` }); talk(null); }} />
  </div>`;
}

/** 不常用的東西都收在這裡，遊戲畫面才不會擠 */
function Menu({ state, dispatch, setSheet, close }) {
  const [sure, setSure] = useState(false);
  const cam = state.room.code && state.video;
  return html`<${Sheet} label="選單" close=${close} class="setup menu"><h3>選單</h3><div class="tiles">
    <button type="button" class="tile" data-guide="roles" onClick=${() => setSheet('roles')}><${Icon} name="help" /><b>說明</b><small>角色和按鈕的意思</small></button>
    <button type="button" class="tile" data-guide="sound" onClick=${() => setSheet('sound')}><${Icon} name=${state.sound?.on ? 'sound' : 'soundOff'} /><b>聲音</b><small>音樂、音效、旁白</small></button>
    ${cam && html`<button type="button" class=${`tile ${cam.active ? 'on' : ''}`} aria-pressed=${!!cam.active} data-guide="camera" onClick=${() => dispatch({ type: 'camera', on: !cam.active })}><${Icon} name=${cam.active ? 'camera' : 'cameraOff'} /><b>鏡頭</b><small>${cam.denied ? '鏡頭被擋住了' : cam.active ? '開著，點一下關掉' : '讓大家看到你'}</small></button>`}
    ${cam?.active && matchMedia('(pointer: coarse)').matches && html`<button type="button" class="tile" onClick=${() => dispatch({ type: 'flipCamera' })}><${Icon} name="flip" /><b>翻轉鏡頭</b><small>換成前面或後面</small></button>`}
    <button type="button" class=${`tile ${sure ? 'sure' : ''}`} data-guide="leave" onClick=${() => (sure ? dispatch({ type: 'leave' }) : setSure(true))}><${Icon} name="door" /><b>${sure ? '確定離開' : '離開'}</b><small>${sure ? '再點一次就離開' : '回到首頁'}</small></button>
  </div></${Sheet}>`;
}

/** 月亮一點一點被吃掉，吃完就換下一個階段 */
function Clock({ v }) {
  const [, tick] = useState(0);
  const ref = useRef({});
  const key = `${v.phase}:${v.step?.index}:${v.step?.kind}`;
  // 畫面時鐘以引擎給的 now 對齊
  if (ref.current.key !== key) ref.current = { key, total: Math.max(1, v.endsAt - v.now) };
  if (ref.current.vn !== v.now) { ref.current.vn = v.now; ref.current.at = performance.now(); }
  useEffect(() => { const t = setInterval(() => tick((n) => n + 1), 200); return () => clearInterval(t); }, []);
  const left = v.endsAt ? Math.max(0, v.endsAt - v.now - (performance.now() - ref.current.at)) : 0;
  const k = v.endsAt ? Math.max(0, Math.min(1, left / ref.current.total)) : 1;
  const s = Math.ceil(left / 1000);
  return html`<div class=${`clock ${v.endsAt && v.phase === 'day' && s <= 10 ? 'soon' : ''}`} role=${v.endsAt ? 'timer' : 'presentation'} aria-label=${v.endsAt ? `剩下 ${s} 秒` : STAGE[v.phase]}>
    <svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="ev-disc"><circle cx="32" cy="32" r="27" /></clipPath></defs>
      <circle cx="32" cy="32" r="30" class="edge" /><circle cx="32" cy="32" r="27" class="lit" />
      <g clip-path="url(#ev-disc)"><circle cx=${32 + 56 * k} cy=${32 - 10 * k} r="28.5" class="dark" /></g></svg>
    <div class="when">${v.endsAt && html`<b>${s >= 100 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : s}</b>`}
      <small>${v.phase === 'night' && v.step ? (v.long ? `第 ${v.long.round} 夜` : STAGE.night) : v.long && v.phase !== 'deal' ? `第 ${v.long.round} 天・${STAGE[v.phase]}` : STAGE[v.phase]}${v.moon && v.moon !== 'calm' && MOONS[v.moon] ? html`<${Icon} name=${v.moon} />` : null}</small>
      ${v.phase === 'night' && v.step?.total > 1 && html`<span class="steps" aria-label=${`第 ${v.step.index + 1} 次，共 ${v.step.total} 次`}>${Array.from({ length: v.step.total }, (_, i) => html`<i class=${i < v.step.index || (i === v.step.index && v.step.kind !== 'open') ? 'on' : ''}></i>`)}</span>`}</div>
  </div>`;
}

function Hold({ state, dispatch, size, show, off }) {
  const on = state.recording;
  const start = (e) => { if (off) return; e.currentTarget.setPointerCapture?.(e.pointerId); dispatch({ type: 'clipStart' }); };
  const stop = () => dispatch({ type: 'clipStop' });
  return html`<${Btn} name="voice" label=${on ? '放開送出' : '按住錄音'} show=${show} size=${size} on=${on} disabled=${off} class="rec" guide="clip" onPointerDown=${start} onPointerUp=${stop} onPointerCancel=${stop} onContextMenu=${(e) => e.preventDefault()} />`;
}

// ── 自己才能看的內容 ───────────────────────────────

const chip = (t, nameOf, scene) => html`<span class="who" style=${`--c:${t.startsWith('p:') ? scene.colorOf(t) : 'var(--ev-person)'}`}>${t.startsWith('p:') ? nameOf(t) : html`<${Icon} name="stone" />`}</span>`;

/** 你是誰：圖、名稱、哪一邊、能力、怎麼贏 */
function Identity({ v }) {
  const me = identity(v);
  return html`<div class="id"><${Face} role=${me.role} full class="hero" />
    <div class="peek-side"><small>${me.title.replace(roleName(me.role), '')}</small><b>${roleName(me.role)}</b><small class="side-of">${me.team}</small>${me.lines.map((t) => html`<span>${t}</span>`)}</div></div>`;
}
/** 只有自己能看的一段：一句大字、補充，查到的人放上頭像 */
function Secret({ s, nameOf, scene }) {
  return html`<div class="secret">
    ${s.targets?.length > 0 && s.roles && html`<div class="news-row">${s.targets.filter((t) => s.roles[t]).map((t) => html`<span class="news-one"><${Face} role=${s.roles[t]} />${chip(t, nameOf, scene)}</span>`)}</div>`}
    ${s.title && html`<b>${s.title}</b>`}${s.lines.map((t) => html`<span>${t}</span>`)}</div>`;
}

/** 中央大卡片。看完按按鈕才繼續。同桌玩時要按住才看得到內容，每個人的卡片外觀都一樣 */
function Card({ v, step, together, peeking, hold, looked, next, nameOf, scene }) {
  const open = !together || peeking;
  const deal = v.phase === 'deal';
  return html`<div class="shade soft"></div><section class=${`peek card ${step.headline === 'secret' ? 'mine-first' : ''}`} role="dialog" aria-label=${step.title}>
    <h3>${step.title}</h3>
    ${step.lines.map((t) => html`<p class="tip">${t}</p>`)}
    <div class="inside">${!open ? html`<div class="secret"><span class="lock"><${Icon} name="eye" /></span><b>別讓旁邊的人看到</b><span>按住左邊的按鈕才會顯示</span></div>`
      : deal ? html`<${Identity} v=${v} />` : html`${step.headline === 'public' && html`<h4>只有你知道</h4>`}<${Secret} s=${step.secret} nameOf=${nameOf} scene=${scene} />`}</div>
    <div class="card-foot">
      ${together && html`<${Who} hold=${hold} big seen=${looked} />`}
      <button type="button" class="go" disabled=${together && !looked} onClick=${next}>${step.button}</button>
    </div>
  </section>`;
}

/** 按住看自己是誰。整局都在同一個位置，每個人的畫面都一樣 */
function Who({ hold, big, seen }) {
  const down = useRef(false);
  const set = (on) => { if (down.current !== on) { down.current = on; hold(on); } };
  useEffect(() => {
    const off = () => set(false);
    addEventListener('blur', off);
    document.addEventListener('visibilitychange', off);
    return () => { removeEventListener('blur', off); document.removeEventListener('visibilitychange', off); off(); };
  }, []);
  const key = (e) => e.key === ' ' || e.key === 'Enter';
  return html`<${Btn} name="eye" label=${big ? (seen ? '按住再看' : '按住看') : '我是誰'} show size=${big ? 'lg' : 'tab'} class=${`who-am ${big && !seen ? 'main pulse' : ''}`} guide="who"
    onPointerDown=${(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); set(true); }} onPointerUp=${() => set(false)} onPointerCancel=${() => set(false)} onLostPointerCapture=${() => set(false)}
    onKeyDown=${(e) => { if (key(e)) { e.preventDefault(); set(true); } }} onKeyUp=${(e) => key(e) && set(false)} onContextMenu=${(e) => e.preventDefault()} />`;
}

/** 一直看得到的一行：還有幾個狼人。點一下看完整清單 */
function DeckPill({ v, open }) {
  const { wolves, others, hidden } = deckInfo(v);
  return html`<button type="button" class="fact wide" data-guide="deck" aria-label=${`這局有 ${wolves} 個狼人，看所有角色`} onClick=${open}>
    <${Icon} name="werewolf" /><b>狼人 ×${wolves}</b><span>${hidden > 0 ? `中間蓋 ${hidden} 張` : `其他 ×${others}`}</span><i class="more">看角色</i></button>`;
}
/** 這局每個角色有幾個、會做什麼；多夜玩法劃掉已經出局的 */
function DeckList({ v, short }) {
  const { roles } = deckInfo(v);
  const name = (id) => (id === v.me.id ? '你' : v.players.find((p) => p.id === id)?.name ?? '');
  const opened = (v.pool ?? []).filter((c) => c.open && c.known);
  return html`<ul class=${`deck-list ${short ? 'short' : ''}`}>${roles.map((r) => html`<li key=${r.id} class=${`${ROLES[r.id].team === 'wolf' ? 'wolf' : ''} ${r.out.length === r.n ? 'gone' : ''}`}>
    <${Face} role=${r.id} /><p><b>${roleName(r.id)}<i>×${r.n}</i></b>${!short && html`<small>${ROLES[r.id].line}</small>`}${r.out.length > 0 && html`<small class="out">已出局：${r.out.map(name).join('、')}</small>`}</p></li>`)}</ul>
    ${!short && roles.some((r) => r.id === 'minion') && html`<p class="tip">${roleName('minion')}幫狼人，但不算在狼人的數量裡</p>`}
    ${opened.length > 0 && html`<p class="tip">中間翻開的牌：${opened.map((c) => roleName(c.known)).join('、')}</p>`}`;
}
/** 開局第一張卡片：公開的，每個人看到的都一樣。看完才看自己是誰 */
function DeckCard({ v, next }) {
  return html`<div class="shade soft"></div><section class="peek card deck-card" role="dialog" aria-label="這局的角色">
    <h3>${v.long ? '這局有' : '這局最多'} ${deckInfo(v).wolves} 個狼人</h3>
    <div class="deck-scroll">${v.long ? null : html`<p class="tip">${deckInfo(v).hidden} 張牌會蓋在中間，所以場上的狼人可能比較少</p>`}
    <${DeckList} v=${v} short /></div>
    <div class="card-foot"><button type="button" class="go" onClick=${next}>看我是誰</button></div>
  </section>`;
}

/** 圖示說明書：公開資訊，每個人看到的都一樣 */
/** 夜晚誰先誰後，討論時拿來推理。所有人看到的內容相同 */
function Order({ v, close }) {
  const long = !!v.long;
  const { steps, idle } = nightOrder(v.deck, v.moon, long);
  return html`<${Sheet} label="夜晚順序" close=${close} class="setup modes order">
    <h3>夜晚順序</h3>
    <p class="order-tip">大家同時點，但照這個順序算。${orderTip(v.deck, v.moon, long)}</p>
    <ol>${steps.map((s) => html`<li class=${s.swap ? 'swap' : ''}>
      <span class="faces">${s.moon ? html`<${Icon} name=${s.moon} />` : s.roles.map((id) => html`<${Face} role=${id} />`)}</span>
      <p><b>${s.moon ? MOONS[s.moon].name : s.roles.map(roleName).join('、')}</b>${s.swap && html`<em>會換身分</em>`}<small>${s.text}</small></p>
    </li>`)}</ol>
    ${idle.length > 0 && html`<p class="order-tip">${idle.map(roleName).join('、')}：${long ? '晚上只猜誰是狼人，不影響結果' : '晚上不會影響身分'}。</p>`}
    ${!long && html`<p class="order-tip">列出的角色可能沒人拿到，牌在中間。</p>`}
  </${Sheet}>`;
}

function Book({ v, over, scene, close }) {
  useEffect(() => {
    scene.setCalm(true);
    let open = true;
    const book = openBook({ mount: over, mode: v.mode, roles: v.deck, onClose() { open = false; close(); } });
    return () => { if (open) book.close(); };
  }, []);
  return null;
}

/** 畫面小或人多時，頭上的頭像會疊在一起，改在下方排成名單 */
export const useRoster = (n) => n > 6 || innerWidth < 700 || innerHeight <= 500;

function Roster({ v, act }) {
  const faces = useFaces(v, act);
  const r = v.result;
  const n = v.players.length;
  const won = (id) => act >= 3 && (r.winnerIds ? r.winnerIds.includes(id) : r.winners.includes(ROLES[r.final[id]]?.team));
  return html`<ul class="roster" style=${`--n:${n <= 6 ? n : Math.ceil(n / 2)}`}>${v.players.map((p) => html`<li key=${p.id} class=${`${won(p.id) ? 'won' : ''} ${r.out.includes(p.id) ? 'gone' : ''} ${v.long ? 'long' : ''}`}>
    <${Face} role=${faces[p.id]} key=${faces[p.id]} class=${act >= 3 ? `team-${ROLES[faces[p.id]]?.team}` : ''} />
    <b>${p.id === v.me.id ? '你' : p.name}</b><small>${roleName(faces[p.id])}</small>${v.long && html`<small class="when">${p.out ? outWhen(p.out) : '活到最後'}</small>`}
    ${act >= 3 && r.scores?.[p.id] ? html`<em><${Icon} name="star" />${r.scores[p.id]}</em>` : null}
  </li>`)}</ul>`;
}

// ── 結果 ───────────────────────────────────────────
function Result({ state, dispatch, act, nameOf, killing }) {
  const r = state.view.result;
  const teams = r.winners;
  const won = r.winnerIds ? r.winnerIds.includes(state.view.me.id) : teams.includes(ROLES[r.final[state.view.me.id]]?.team);
  const host = !state.room.code || state.room.hostId === state.room.me;
  const swaps = r.swaps ?? [];
  const step = useSwapStep(act, swaps.length);
  const roster = act >= 2 && useRoster(state.view.players.length);
  if (act < 3) {
    if (killing) return null; // 演出時不要有字擋住
    const s = swaps[step - 1];
    return html`<${Console}>${roster && html`<${Roster} v=${state.view} act=${act} />`}<${Line} text=${r.history ? ['看看大家的身分', whyLine(r, nameOf)] : act === 0 ? ['大家投給誰？', '每個人都走到自己投的人身邊'] : act === 1 ? outLine(r, nameOf)
      : s ? ['夜裡身分被換過', swapLine(s, nameOf, r.initial)] : ['翻開大家一開始的身分', swaps.length ? '接著看夜裡換了什麼' : '夜裡沒有人被換過']} /></${Console}>`;
  }
  return html`<div class=${`win team-${teams[0] ?? 'none'}`} role="status">
      <span class="win-face"><${Icon} name=${{ village: 'villager', wolf: 'werewolf', scapegoat: 'scapegoat' }[teams[0]] ?? 'peace'} /></span>
      <b>${teams.length ? `${teams.map((t) => (t === 'scapegoat' ? roleName(t) : TEAMS[t].name)).join('、')}贏了` : '沒有人贏'}</b>
      ${won && html`<i class="rays" aria-hidden="true"></i>`}
    </div>
    <${Console}>
      ${roster && html`<${Roster} v=${state.view} act=${act} />`}
      <div class="why"><b>${whyLine(r, nameOf)}</b><small>${mineLine(r, state.view.me.id)}</small>${r.pool?.length > 0 && html`<small class="pool">沒人拿到的牌：${r.pool.map(roleName).join('、')}</small>`}</div>
      <div class="acts">
        <${Btn} name="door" label="離開" show onClick=${() => dispatch({ type: 'leave' })} />
        ${host
          ? html`<${Btn} name="replay" label="再玩一次" show class="main pulse" guide="again" onClick=${() => dispatch({ type: 'again' })} />`
          : html`<${Mic} state=${state} dispatch=${dispatch} show />`}
      </div>
    </${Console}>`;
}

// ── 對話 ───────────────────────────────────────────
/** 一則對話的文字 */
const lineText = (l, players) => l.text ?? (l.kind === 'claim' ? claimText(l, players) : '');

/** 討論時固定看得到最近說的話，錯過泡泡也沒關係。點一下看全部、打字 */
function Feed({ v, together, open }) {
  const name = (id) => (id === v.me.id ? '你' : v.players.find((p) => p.id === id)?.name ?? '');
  const mine = v.players.find((p) => p.id === v.me.id)?.name;
  const list = v.log.filter((l) => l.from).slice(-2);
  return html`<button type="button" class="feed" data-guide="chat" aria-label="看全部對話，也可以打字" onClick=${open}>
    <span class="said">${list.length ? list.map((l) => {
      const text = l.kind === 'whisper' ? `悄悄告訴${name(l.to)}${l.text && !together ? `：${l.text}` : ''}` : l.kind === 'clip' ? '傳了一段錄音' : lineText(l, v.players);
      const asks = l.from !== v.me.id && mine && text.includes(mine) && /[？?]/.test(text);
      return html`<span key=${l.id} class=${asks ? 'asks' : ''}><b>${name(l.from)}</b>${text}</span>`;
    }) : html`<span>還沒有人說話</span>`}</span>
    <i class="more"><${Icon} name="chat" />打字</i>
  </button>`;
}

function Chat({ state, dispatch, send, setSheet, scene, to, setTo }) {
  const v = state.view;
  const log = v?.log ?? state.lobbyLog;
  const me = v?.me.id ?? state.room.me;
  const list = v?.players ?? state.room.players;
  const name = (id) => list.find((p) => p.id === id)?.name ?? '';
  const [text, setText] = useState('');
  useEffect(() => () => setTo(null), []);
  const end = useRef();
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [log.length]);
  const say = (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    dispatch(to ? { type: 'whisper', to, text: t } : { type: 'chat', text: t });
    setText('');
    setTo(null);
  };
  const truth = v?.me.truth;
  const deck = v ? [...new Set(v.deck)] : [];
  return html`<${Sheet} label="對話" close=${() => setSheet(null)} class="chat">
    <div class="log" aria-live="polite">
      ${log.map((l) => html`<div key=${l.id} class=${`line ${l.from === me ? 'mine' : ''} ${l.kind ?? 'say'}`} style=${`--c:${scene.colorOf(l.from ?? '') ?? 'var(--ev-person)'}`}>
        ${l.from && html`<span class="by">${name(l.from)}</span>`}
        <span class="txt">${l.kind === 'whisper' ? html`<${Icon} name="whisper" />${name(l.to)} ${l.text ?? ''}`
          : l.kind === 'clip' ? html`<button type="button" class="clip" onClick=${() => dispatch({ type: 'playClip', clipId: l.clipId })}><${Icon} name="play" />${Math.ceil((l.ms ?? 1000) / 1000)}″</button>`
          : l.kind === 'claim' ? html`<${Face} role=${l.role} />${lineText(l, list)}` : l.text}</span>
      </div>`)}<span ref=${end}></span>
    </div>
    ${v && v.phase === 'day' && !v.me.out && !(v.long && v.me.told) && html`<p class="tip">說自己是誰（可以說謊）</p><div class="claims" role="group" aria-label="說自己是">
      ${truth?.role && html`<button type="button" class="dk true" aria-label="說實話" onClick=${() => send({ ...truth, type: 'claim' })}><${Icon} name="chat" /><i class="cap">說實話</i></button>`}
      ${deck.map((id) => html`<button type="button" class="dk" aria-label=${`我是${roleName(id)}`} onClick=${() => send({ type: 'claim', role: id })}><${Face} role=${id} /><i class="cap">${roleName(id)}</i></button>`)}
    </div>`}
    ${v && v.phase === 'day' && v.comms?.whispersLeft > 0 && html`<p class="tip">悄悄話：選一個人，${v.long ? '一天' : '一局'}只能說一次</p><div class="tos" role="group" aria-label="說悄悄話"><${Icon} name="whisper" />
      ${list.filter((p) => p.id !== me && !p.out).map((p) => html`<button type="button" class=${`who ${to === p.id ? 'on' : ''}`} aria-pressed=${to === p.id} style=${`--c:${scene.colorOf(p.id)}`} onClick=${() => setTo(to === p.id ? null : p.id)}>${p.name}</button>`)}</div>`}
    ${v?.phase === 'day' && state.room.code && !v.me.out && !state.room.together && html`<${Hold} state=${state} dispatch=${dispatch} size="tab" show off=${v.comms && !v.comms.canVoice} />`}
    <form class="say-in" onSubmit=${say}><input value=${text} onInput=${(e) => setText(e.target.value)} maxlength="120" aria-label="訊息" placeholder=${to ? `悄悄告訴${name(to)}` : v?.comms?.ghost ? '打給出局的人' : '打字給大家'} enterkeyhint="send" autocomplete="off" />
      <button class="mini go" aria-label="送出"><${Icon} name="send" /></button></form>
  </${Sheet}>`;
}
