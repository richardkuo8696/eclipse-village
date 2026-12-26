// 介面進入點。把狀態變成 3D 場景的樣子與畫面上的按鈕，不存遊戲狀態、不寫角色規則。
import { render as mount } from 'preact';
import { createScene } from '../scene/index.js';
import { createPicker, createPeek, createCoach, createIntro, stepFor, trackPick } from '../guide/index.js';
import { MODES } from '../engine/modes.js';
import { ROLES } from '../shared/roles.js';
import { KILL, killPlan, longPlan, revealTimes } from '../shared/reveal.js';
import { cleanEffect, MOMENTS } from '../shared/effects.js';
import { theme } from '../scene/theme.js';
import { html } from './dom.js';
import { App, useRoster } from './app.js';

const SKY = { deal: 'dusk', night: 'night', dawn: 'dawn', day: 'day', vote: 'vote', verdict: 'vote', result: 'dawn' };

/** 每段過場的長度，毫秒。結果階段的節奏另外寫在 results() */
const CINE_MS = { deal: 2600, night: 3000, dawn: 3000, vote: 1500, result: 1900, win: 2300 };

/** 這台裝置看過哪一段教學動畫 */
const INTRO_KEY = 'eclipse-village:intro-seen';
const introsSeen = () => { try { return JSON.parse(localStorage.getItem(INTRO_KEY)) ?? []; } catch { return []; } };

export function createUI({ root, dispatch: emit }) {
  root.classList.add('ev-ui');
  root.innerHTML = '<div class="hud"></div><div class="touch"></div><div class="over"></div>';
  const [hud, touch, over] = root.children;
  const canvas = document.getElementById('scene') ?? document.body.insertBefore(document.createElement('canvas'), root);
  const params = new URLSearchParams(location.search);
  const scene = createScene({ canvas, quality: params.get('quality') ?? 'auto' });

  const dispatch = (e) => {
    if (e.type === 'intro') { playIntro(e.mode); return; }
    // 第一次玩狼人殺，先看它的教學動畫
    if (e.type === 'solo' && MODES[e.mode]?.long && !introsSeen().includes('long')) { playIntro('long', () => emit(e)); return; }
    emit(e);
  };

  // 按鈕的聲音對所有角色都一樣，能不能播由 audio 決定
  const sfx = (name) => dispatch({ type: 'sfx', name });
  hud.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b?.dataset.guide === 'tell' || b?.dataset.guide === 'ready') guide.done(b.dataset.guide);
    if (b) sfx(b.matches('.x, .shade') ? 'cancel' : b.matches('.go, .main, .yes') ? 'confirm' : 'click');
  });
  // 人多時光圈會疊在一起：手指點到哪裡，就選中心離手指最近的那個
  touch.addEventListener('click', (e) => {
    if (!e.isTrusted || !e.detail || !e.target.closest('.ev-target')) return;
    let best = null;
    let bd = Infinity;
    for (const el of touch.querySelectorAll('.ev-target:not([hidden], .hold)')) {
      const r = el.getBoundingClientRect();
      const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
      if (d < bd) { bd = d; best = el; }
    }
    if (!best || best.contains(e.target) || e.target.closest('.hold')) return;
    e.stopPropagation();
    best.click();
  }, true);
  touch.addEventListener('click', (e) => { if (e.target.closest('.ev-target')) sfx('tap'); });

  let state = null;
  let prev = {};
  let peeking = false;
  let picked = [];
  // 結果畫面自己的進度：看票 → 出局 → 換回真相 → 勝利
  let act = 0;
  let actTimers = [];

  // 過場：依公開的階段決定，所有人看到的完全一樣
  let cine = null;
  let cineTimer = 0;
  function play(name) {
    clearTimeout(cineTimer);
    cine = { name, id: (cine?.id ?? 0) + 1 };
    scene.cine(name);
    cineTimer = setTimeout(endCine, CINE_MS[name]);
  }
  function endCineQuietly() { clearTimeout(cineTimer); if (cine) { cine = null; scene.endCine(); } }
  function endCine() {
    if (!cine) return;
    clearTimeout(cineTimer);
    cine = null;
    scene.endCine();
    sync(); draw();
  }

  /** 擊殺演出：3D 動作加上畫面特效。list 來自公開的結果，所有人看到的一樣 */
  let killing = null;
  let killTimers = [];
  const effectOf = (id) => cleanEffect(state?.room?.players.find((p) => p.id === id)?.fx ?? (id === 'me' ? state?.profile?.fx : null));
  /** 個人特效。時機只看公開的事：進場、投完票、出局、贏了 */
  const flair = (id, moment, wait) => scene.fx(id, moment, effectOf(id), wait);

  /** 挑特效的畫面：讓自己的人物站出來，挑一個就演一次 */
  let dressing = false;
  let trial = null; // 正在試演的時刻
  let trialTimer = 0;
  function dress(on) {
    if (dressing === on) return;
    dressing = on;
    endTrial();
    if (!state?.room) {
      scene.setPlayers(on ? [{ id: 'me' }] : [], on ? 'me' : null);
      scene.setShot(on ? 'ring' : 'home', { cut: true });
    }
    root.classList.toggle('dressing', on);
    sync();
    if (on) tryFx('arrive');
  }
  function endTrial() {
    clearTimeout(trialTimer);
    if (trial) scene.setPerson(trial.id, { out: 0, raise: 0 });
    trial = null;
  }
  function tryFx(moment) {
    endTrial();
    const id = state.room?.me ?? 'me';
    trial = { id, moment };
    if (moment === 'down') scene.kill(id, 'vote', { camera: false });
    if (moment === 'win' || moment === 'vote') scene.setPerson(id, { raise: 1 });
    flair(id, moment, moment === 'down' ? KILL.ground - 0.2 : 0);
    trialTimer = setTimeout(endTrial, (moment === 'down' ? KILL.ground + 2.4 : MOMENTS[moment].sec) * 1000);
  }
  function kills(list) {
    stopKills();
    list.forEach((k, i) => {
      const alone = !list.some((o, j) => j < i && o.at === k.at); // 同時出局的只有一位給特寫
      killTimers.push(setTimeout(() => {
        scene.kill(k.id, k.kind, { camera: alone });
        dying.add(k.id);
        flair(k.id, 'down', KILL.ground - 0.2);
        if (alone) { killing = { ...k, n: (killing?.n ?? 0) + 1, ids: list.filter((o) => o.at === k.at).map((o) => o.id) }; draw(); }
      }, k.at * 1000));
    });
    if (list.length) killTimers.push(setTimeout(() => { killing = null; draw(); }, (list.at(-1).at + KILL.end) * 1000));
  }
  const dying = new Set(); // 演出已經開始的人
  /** 多夜玩法：先演出局，再出現說明卡片。show 是還沒演完的那一段 */
  let show = null;
  let showTimers = [];
  function stopShow() { showTimers.forEach(clearTimeout); showTimers = []; show = null; }
  function longStage(v) {
    const plan = longPlan(v);
    if (!plan) return;
    show = { news: new Set(v.long.news), votes: v.phase === 'verdict' && !v.step };
    const at = (s, fn) => showTimers.push(setTimeout(fn, s * 1000));
    if (show.votes) {
      visit(v.long.vote.votes);
      at((plan.kills[0]?.at ?? plan.ready) - 0.5, () => visit({}));
    }
    kills(plan.kills);
    at(plan.ready, () => { stopShow(); sync(); people(); draw(); });
  }
  /** 已經出局，而且演出開始了 */
  const down = (p) => !!p.out && !(show?.news.has(p.id) && !dying.has(p.id));
  function stopKills() { killTimers.forEach(clearTimeout); killTimers = []; killing = null; dying.clear(); }

  /** 教學動畫借用首頁的村莊，演完把首頁還原，再做 after */
  let intro = null;
  let greeted = false; // 開啟網頁後，要不要自動播已經決定過了
  function playIntro(mode, after = () => {}) {
    if (intro || state.room) return;
    root.classList.add('showing');
    frameIntro();
    intro = createIntro({
      layer: over, scene, mode, voiced: !!state.sound?.on && state.sound.voice > 0,
      kill(id, kind, text) {
        const n = (killing?.n ?? 0) + 1;
        scene.kill(id, kind);
        killing = { kind, n, text };
        killTimers.push(setTimeout(() => { killing = null; draw(); }, KILL.end * 1000));
        draw();
      },
      stopKill() { stopKills(); draw(); },
      sound: (name) => emit({ type: 'demo', name }),
      onEnd() {
        intro = null;
        try { localStorage.setItem(INTRO_KEY, JSON.stringify([...new Set([...introsSeen(), mode])])); } catch { /* 無痕模式：下次開啟會再播 */ }
        root.classList.remove('showing');
        if (!state.room) {
          scene.endCine();
          scene.setVisits({});
          scene.setPlayers([], null);
          scene.setSky(SKY.deal);
          scene.setShot('home');
          after();
        }
        sync(); draw();
      },
    });
    draw();
  }
  /** 鏡頭避開上面的跳過和下面的字幕 */
  function frameIntro() {
    const H = innerHeight;
    const flat = H <= 500 && innerWidth > H;
    scene.setInset({ top: (flat ? 96 : 190) / H, bottom: (flat ? 84 : 190) / H, side: 0.05 });
  }

  let kick = null; // 大廳裡房主點到的電腦玩家
  const setKick = (id) => { kick = id; draw(); };
  let covered = false; // 有面板蓋著畫面
  let talkTo = null; // 討論時走去找誰
  const onSheet = (on) => {
    if (covered === on) return;
    covered = on;
    if (on) guide.clear(); else setTimeout(draw); // 等這次繪製結束再畫
  };
  const talk = (id) => { talkTo = id; draw(); };

  const send = (action) => dispatch({ type: 'act', action });
  const anchorOf = (t) => scene.anchorOf(t);
  const picker = createPicker({
    layer: touch, anchorOf,
    onCommit(targets) {
      coach.done('pick');
      sfx('confirm');
      send(targets.length ? { type: 'pick', targets } : { type: 'skip' });
    },
    onChange(ids) { picked = ids; people(); },
  });
  let looked = false; // 同桌玩時，這張卡片按住看過了沒
  let closed = null; // 已經按掉的卡片
  let deckSeen = false; // 開局先看過這局有哪些角色，再看自己是誰
  const deckFirst = () => state?.view?.phase === 'deal' && !deckSeen;
  const seeDeck = () => { deckSeen = true; draw(); };
  let last = null; // 這一拍選了誰，結果卡會用到
  const stepNow = () => (state?.view ? stepFor(state.view, { solo: !state.room?.code, last }) : null);
  const cardOpen = () => { if (cine || show || state?.view?.long?.rush) return false; const s = stepNow(); return s?.mode === 'card' && closed !== s.key; };
  const next = () => { closed = stepNow().key; peeking = false; send({ type: 'next' }); sync(); draw(); };
  function openCard() { peeking = true; draw(); }
  function closeCard(ms) {
    peeking = false;
    if (ms > 350) looked = true;
    sync();
    draw();
  }
  let heldAt = 0;
  const hold = (on) => { if (on) { heldAt = performance.now(); openCard(); } else if (peeking) closeCard(performance.now() - heldAt); };
  const peek = createPeek({
    layer: touch, anchorOf,
    onOpen: openCard,
    onClose: closeCard,
  });
  const coach = createCoach({ layer: touch, anchorOf });
  const guide = createCoach({ layer: over, anchorOf }); // 指著按鈕的手，要畫在按鈕上面

  const nameOf = (t) => {
    if (t === 'peace') return '今天不投任何人';
    if (t?.startsWith('c:')) return `月石 ${+t.slice(2) + 1}`;
    const id = t?.replace(/^p:/, '');
    return (state?.view?.players ?? state?.room?.players ?? []).find((p) => p.id === id)?.name ?? '';
  };

  scene.onTap((target) => {
    const v = state?.view;
    // 大廳：房主點電腦玩家可以請他離開
    if (!v && state?.room?.hostId === state?.room?.me && target?.startsWith('p:')) {
      const bot = state.room.players.find((p) => p.id === target.slice(2) && p.isBot);
      kick = bot?.id ?? null;
      draw();
      return true;
    }
    if (v?.phase !== 'day' || !target?.startsWith('p:')) return false;
    const id = target.slice(2);
    if (id === v.me.id || v.me.out || v.players.find((p) => p.id === id)?.out) return false;
    if (v.players.find((p) => p.id === v.me.id)?.point !== id) send({ type: 'point', target: id });
    talk(id);
    return true;
  });

  function people() {
    const v = state?.view;
    const list = v?.players ?? state?.room?.players ?? [];
    const levels = state?.voice?.levels ?? {};
    const asleep = v?.phase === 'night';
    const speaker = list.reduce((a, p) => ((levels[p.id] ?? 0) > (levels[a] ?? 0.12) ? p.id : a), null) ?? talking();
    for (const p of list) {
      const talk = levels[p.id] ?? (talking() === p.id ? 0.7 : 0);
      const gone = down(p);
      const act1 = trial?.id === p.id ? trial.moment : null;
      scene.setPerson(p.id, {
        sleep: asleep && !gone && !picked.includes(`p:${p.id}`) ? 1 : 0,
        talk: talk > 0.08 ? Math.min(1, talk * 1.5) : 0,
        pop: picked.includes(`p:${p.id}`) ? 1 : talk > 0.12 ? 0.45 : 0,
        raise: gone ? 0 : ['win', 'vote'].includes(act1) || p.point || (v?.phase === 'vote' && p.voted) || (v?.phase === 'result' && act >= 3 && won(p.id)) ? 1 : 0,
        out: gone || act1 === 'down' || (v?.result && !v.long && (dying.has(p.id) || (act >= 2 && v.result.out.includes(p.id)))) ? 1 : 0,
      });
      scene.lookAt(p.id, p.point ?? (speaker !== p.id ? speaker : null));
    }
  }
  const won = (id) => { const r = state.view.result; return r?.winnerIds?.includes(id) ?? r?.winners.includes(ROLES[r.final[id]]?.team); };
  /** 剛剛用文字說話的人，讓人物動嘴巴 */
  const talking = () => {
    const l = state?.view?.log?.at(-1) ?? state?.lobbyLog?.at(-1);
    return l && l.from && (l.kind ?? 'say') === 'say' && performance.now() - (seen.get(l.id) ?? 0) < 1200 + (l.text?.length ?? 0) * 110 ? l.from : null;
  };
  const seen = new Map();

  const visit = (map) => scene.setVisits(Object.fromEntries(Object.entries(map).map(([id, to]) => [id, to && to !== 'peace' ? to.replace(/^p:/, '') : null])));

  function results(v, late) {
    actTimers.forEach(clearTimeout);
    actTimers = [];
    act = late ? 3 : 0;
    if (late) return;
    const times = revealTimes(v.result);
    const at = (s, n) => actTimers.push(setTimeout(() => { act = n; if (n === 2) sync(); if (n === 3) { scene.setStones(false); play('win'); for (const p of v.players) if (won(p.id)) flair(p.id, 'win', 0.3); } people(); draw(); }, s * 1000));
    // 大家同時走到自己投的人身邊，之前不會看到誰投誰
    if (!v.long) visit(v.result.votes);
    actTimers.push(setTimeout(() => visit({}), (times.out - 0.5) * 1000)); // 動手前先散開
    at(times.out, 1);
    at(times.swaps, 2);
    at(times.done, 3);
    kills(killPlan(v.result));
  }

  function sync() {
    const { room, view: v } = state;
    const list = v?.players ?? room?.players ?? [];
    const phase = v?.phase ?? (room ? 'lobby' : 'home');
    const changed = phase !== prev.phase;
    // 獵人開槍和它的結果，跟前一段是同一個階段，但要重新演
    const stage = `${phase}:${['shot', 'after'].includes(v?.step?.kind) ? v.step.kind : ''}`;
    const joining = !prev.phase || prev.phase === 'home';
    // 重新整理或中途加入：房間會比遊戲畫面早一點到，所以看的是有沒有從發牌開始玩
    const late = joining || (!!v && !prev.view && phase !== 'deal');
    for (const l of (v?.log ?? state.lobbyLog ?? [])) if (!seen.has(l.id)) {
      const old = changed && !prev.phase;
      seen.set(l.id, old ? 0 : performance.now());
      if (!old && l.from && l.from !== (v?.me.id ?? room?.me) && ['say', 'clip', undefined].includes(l.kind)) sfx('message');
    }

    last = trackPick(v, last);
    const card = stepNow()?.key ?? null;
    if (card !== prev.card) { looked = false; peeking = false; if (phase === 'deal') closed = null; }
    if (room) scene.setPlayers(list, v?.me.id ?? room.me);
    if (stage !== prev.stage) { stopKills(); stopShow(); }
    const voted = phase === 'vote' ? list.filter((p) => p.voted).map((p) => p.id) : [];
    if (phase === 'vote' && prev.phase === 'vote') for (const id of voted) if (!prev.voted.includes(id)) flair(id, 'vote');
    if (phase === 'lobby' && prev.phase === 'lobby') for (const p of list) if (!prev.ids.includes(p.id)) flair(p.id, 'arrive', 0.2);
    if (phase === 'lobby' && changed && joining) flair(room.me, 'arrive', 3.4); // 走進村子的運鏡結束後
    if (phase === 'deal' && changed) list.forEach((p, i) => flair(p.id, 'arrive', 0.5 + i * 0.08));
    if (changed) {
      // 先載好這副牌的頭像，揭曉時才不會空一格。整副牌是公開的
      if (phase === 'deal') for (const id of new Set(v.deck)) new Image().src = theme.roleFace(id);
      scene.setSky(SKY[phase] ?? 'dusk', !prev.phase);
      if (phase === 'home') { scene.setShot('home'); scene.setPlayers([], null); } else if (scene.shot === 'home') scene.setShot('ring');
      talkTo = null;
      kick = null;
      deckSeen = false;
      if (phase !== 'result') scene.setVisits({});
      // 中途加入或重新整理時不補播
      if (v && CINE_MS[phase] && (phase === 'deal' || !late) && !v.long?.rush) play(phase); else endCineQuietly();
      if (phase === 'result') results(v, late); else { actTimers.forEach(clearTimeout); act = 0; }
    }
    if (stage !== prev.stage && v?.long && !late) longStage(v);
    // 出局的人這一次沒有選人，就沒有結果可看，直接往下
    if (!cine && v?.long && v.me.out && v.step?.kind === 'vision' && !v.prompt?.picked?.length && closed !== card) {
      closed = card;
      setTimeout(() => send({ type: 'next' }));
    }
    // 鏡頭要避開上下的按鈕。用像素算，所以每種螢幕都剛好
    if (phase === 'day') visit(Object.fromEntries(list.map((p) => [p.id, p.point])));
    const H = innerHeight;
    const wide = innerWidth > H;
    const flat = H <= 500 && wide; // 橫拿手機時按鈕在兩側
    const tiny = H <= 560 && !wide; // 直式又很矮，例如鍵盤打開時
    const short = H <= 700 && !wide;
    const top = flat ? (phase === 'result' ? 100 : list.length > 8 || phase === 'lobby' ? 92 : 44) : tiny ? (phase === 'result' ? 190 : 150) : phase === 'result' ? (H <= 760 ? 236 : 290) : phase === 'lobby' ? 208 : phase === 'day' ? (wide ? 290 : short ? 226 : 292) : wide ? 262 : short ? (phase === 'night' ? 238 : 214) : 228;
    let foot = flat ? (phase === 'result' ? 150 : 74) : tiny ? 128 : phase === 'night' || phase === 'vote' ? (short ? 104 : 126)  : phase === 'result' ? (short ? 206 : 250) : short ? 204 : phase === 'day' && !wide ? 270 : 196;
    // 揭曉的名單在下方，人物往上讓；太擠時至少留一條給他們
    if (phase === 'result' && act >= 2 && useRoster(list.length)) foot = Math.min(foot + 130, H - top - 130);
    const pill = v && phase !== 'result' && !flat ? 38 : 0; // 說明下面多一行「狼人 ×2」
    scene.setShift(dressing && flat ? 0.24 : 0);
    if (intro) frameIntro(); else scene.setInset(dressing ? { top: (flat ? 60 : 110) / H, bottom: flat ? 0.12 : tiny ? 0.64 : 0.56, side: flat ? 0.27 : 0.05 } : { top: (top + pill) / H, bottom: foot / H, side: flat ? 0.24 : 0.05 });
    scene.setStones(!v?.long && (phase === 'night' || (phase === 'result' && act < 3)));

    // 點選：夜晚點一下，投票可一直改。其他階段的操作由大按鈕處理
    const prompt = !cine && !show && !v?.long?.rush && !(v?.long && v.prompt?.ability === 'look') && ((phase === 'night' && (v.step?.kind ?? 'tap') === 'tap') || phase === 'vote' || v?.prompt?.ability === 'shoot') && !cardOpen() ? v.prompt : null;
    const turn = `${v?.long?.round ?? 0}:${phase}:${v?.step?.index ?? 0}`;
    // 同桌時每個人看到的光圈都一樣，旁人從光圈位置猜不出角色。遠端和自己玩只亮真的能點的
    const decoys = prompt && phase === 'night' && room.together
      ? [...list.filter((p) => p.id !== v.me.id && !p.out).map((p) => `p:${p.id}`), ...(v.long ? [] : ['c:0', 'c:1', 'c:2'])].filter((t) => !prompt.targets.includes(t)) : [];
    picker.update({ prompt: prompt && phase === 'vote' ? { ...prompt, canSkip: false } : prompt, turn, live: phase === 'vote', labelOf: nameOf, selected: prompt?.picked, decoys });

    // 同桌玩時也可以按住自己看身分，每個人都在同一個位置做同一個動作
    const self = v && `p:${v.me.id}`;
    if (v && !cine && room?.together && phase !== 'result' && !cardOpen() && !(prompt?.targets ?? []).includes(self)) peek.show(self, '按住看自己的身分'); else peek.hide();
    // 卡片開著時不留任何可以點的光圈
    touch.hidden = cardOpen();

    if (cine || cardOpen()) coach.clear();
    else if (prompt && !prompt.done) coach.hint('pick', (prompt.heal && !room.together ? [prompt.victim] : [...prompt.targets, ...decoys]).filter((t) => t !== 'peace').sort(), 'tap');
    else coach.clear();
    root.dataset.phase = phase;
    root.classList.toggle('has-card', cardOpen());
    prev = { phase, stage, view: !!v, step: turn, card, voted, ids: list.map((p) => p.id) };
  }

  function draw() {
    if (!state) return;
    mount(html`<${App} state=${state} dispatch=${dispatch} send=${send} scene=${scene} act=${act} peeking=${peeking} nameOf=${nameOf} seen=${seen} over=${over} hold=${hold} cine=${cine} killing=${killing} show=${show} down=${down} skip=${show ? null : endCine} talkTo=${talkTo} talk=${talk} onSheet=${onSheet} dress=${dress} tryFx=${tryFx} kick=${kick} setKick=${setKick} looked=${looked} card=${cardOpen()} deckFirst=${deckFirst()} seeDeck=${seeDeck} step=${stepNow()} waiting=${!!stepNow() && closed === stepNow().key} next=${next} />`, hud);
    // 白天指著下一步：先「告訴大家」，說過了指「去投票」
    const v = state.view;
    const me = v?.players.find((p) => p.id === v.me.id);
    const b = v?.phase === 'day' && !v.me.out && !me?.ready && !talkTo && !covered && (hud.querySelector('[data-guide=tell]') ?? hud.querySelector('[data-guide=ready]'));
    if (b) guide.hint(b.dataset.guide, b.querySelector('.aim')); else guide.clear();
  }

  // 文字說完後嘴巴要停，定時補一次
  const beat = setInterval(() => { if (state) people(); }, 250);

  return {
    render(next) {
      state = next;
      if (intro && state.room) intro.close(); // 重新整理後回到了原本的房間
      sync(); people(); draw();
      if (greeted || state.net?.status === 'connecting') return;
      greeted = true;
      if (!state.room && !introsSeen().includes('short')) playIntro('short');
    },
    anchorOf,
    setHighlight(ids) { picked = ids; people(); },
    scene,
    destroy() {
      clearInterval(beat);
      clearTimeout(cineTimer);
      actTimers.forEach(clearTimeout);
      stopKills(); stopShow(); clearTimeout(trialTimer);
      intro?.close();
      picker.destroy(); peek.destroy(); coach.destroy(); guide.destroy();
      mount(null, hud);
      scene.destroy();
    },
  };
}
