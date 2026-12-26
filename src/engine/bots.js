// 電腦玩家。只看自己的 view 做決定，和真人拿到一樣多的資訊。
import { isWolf, teamOf } from './abilities.js';
import { infer, readAccusations, readClaims } from './belief.js';
import { PEACE } from './judge.js';
import { line, nameOf, readText } from './speech.js';

const SECOND = 1000;
const slot = (id) => `p:${id}`;
const between = (rng, a, b) => a + rng.next() * (b - a);

export function nextBotTime(s) {
  return Math.min(Infinity, ...Object.values(s.bots ?? {}).flatMap((b) => b.plan.map((p) => p.at)));
}

// 進入新階段時，替每個電腦玩家排好這個階段要做的事
export function planBots(s, rng, now, only) {
  s.bots ??= {};
  // 輪流開口的次序
  const order = s.phase === 'day' ? rng.shuffle(s.players.filter((p) => p.isBot)).map((p) => p.id) : [];
  for (const p of s.players) {
    if (only && !only.includes(p.id)) continue;
    if (!p.isBot) { delete s.bots[p.id]; continue; }
    const bot = s.bots[p.id] ??= { plan: [], replies: 0 };
    if (s.phase === 'deal') { bot.replies = 0; bot.story = null; }
    bot.plan = [];
    const add = (what, a, b) => bot.plan.push({ what, at: now + between(rng, a, b) });
    // 沒有倒數時照原本的長度安排，說完就安靜等真人
    const left = s.endsAt === null ? s.times[s.phase] ?? 0 : s.endsAt - now;
    const quick = s.pace === 'wait';
    if (s.phase === 'night' && s.step.kind === 'tap') {
      if (quick) add('tap', 0.3 * SECOND, SECOND);
      else add('tap', 1.5 * SECOND, Math.min(6 * SECOND, left * 0.6));
    }
    if (s.phase === 'day') {
      // 開場接力表態，之後輪流說想法直到快投票
      const gap = Math.min(4 * SECOND, (left * 0.35) / order.length);
      const seat = order.indexOf(p.id);
      const opening = gap * order.length;
      add('claim', SECOND + gap * seat, SECOND + gap * (seat + 0.25));
      const rounds = Math.max(2, Math.round(left / (60 * SECOND)));
      const slice = (left * 0.94 - opening - gap) / (rounds * order.length);
      for (let i = 0; i < rounds; i++) {
        const start = opening + gap + slice * (i * order.length + seat);
        add('accuse', start, start + slice);
      }
      if (rng.next() < 0.35) add('whisper', left * 0.4, left * 0.8);
    }
    if (s.phase === 'vote' && quick) add('vote', SECOND, 3 * SECOND);
    else if (s.phase === 'vote') add('vote', 2 * SECOND, Math.min(12 * SECOND, left * 0.7));
    bot.plan.sort((a, b) => a.at - b.at);
  }
}

export function runBots(s, rng, now, act, viewFor) {
  let busy = false;
  const limit = Math.min(now, s.endsAt ?? now);
  for (const [id, bot] of Object.entries(s.bots ?? {})) {
    if (!bot.plan.length || bot.plan[0].at > limit) continue;
    const { what, at, ...detail } = bot.plan.shift();
    busy = true;
    const step = { view: viewFor(s, id, at), rng, bot, id, do: (action) => act(id, action, at), detail };
    if (DO[what](step) === 'later') {
      bot.plan.push({ what, ...detail, at: at + 5 * SECOND });
      bot.plan.sort((a, b) => a.at - b.at);
    }
  }
  return busy;
}

// 真人說話後：被點名的人回應，公開發言還會有一兩個人接話
export function botsHeard(s, rng, entry, now) {
  if (s.phase !== 'day' || !entry.text) return;
  const speaker = s.players.find((p) => p.id === entry.from);
  if (!speaker || speaker.isBot) return;
  const { accuse, asked, topic } = readText(entry.text, s.players, entry.from);
  const limit = Math.max(3, Math.round(s.times.day / (45 * SECOND)));
  const free = [];
  const plan = (bot, item, delay) => {
    bot.replies++;
    bot.plan.push({ ...item, at: now + delay });
    bot.plan.sort((a, b) => a.at - b.at);
  };
  let answered = false;
  for (const p of s.players) {
    if (!p.isBot || (entry.hears && !entry.hears.includes(p.id))) continue;
    if (entry.to && entry.to !== p.id) continue;
    const bot = s.bots[p.id];
    if (bot.replies >= limit) continue;
    const kind = accuse === p.id ? 'defend' : asked.includes(p.id) || entry.to === p.id ? 'answer' : null;
    if (!kind) { free.push(bot); continue; }
    answered = true;
    plan(bot, { what: 'reply', kind, topic, to: entry.to ? entry.from : null }, between(rng, 2, 4) * SECOND);
  }
  if (entry.to) return;
  // 表態或指控要有人接話；其他閒聊只要一個人回就好
  const weighty = entry.kind === 'claim' || accuse;
  const count = weighty ? 2 : answered ? 0 : 1;
  rng.shuffle(free).slice(0, count).forEach((bot, i) => {
    plan(bot, { what: 'react', about: entry.from, accuse }, (between(rng, 2, 3) + i * 1.5) * SECOND);
  });
}

const others = (view) => view.players.filter((p) => p.id !== view.me.id);
const nameIn = (view, id) => nameOf(slot(id), view.players);

// 現在該替哪一邊打算
function goalOf(view, mind) {
  if (view.me.initial === 'drunk' && view.me.role === 'drunk') return 'village';
  const best = Object.entries(mind.self).sort((a, b) => b[1] - a[1])[0];
  return best[1] > 0.6 ? best[0] : teamOf(view.me.role);
}

const DO = {
  tap({ view, rng, do: act }) {
    const { ability, targets } = view.prompt;
    act({ type: 'pick', targets: [chooseTap(view, ability, targets, rng)] });
  },

  claim({ view, rng, bot, do: act }) {
    if (!view.comms.canText) return 'later';
    const mind = infer(view, rng, { steps: 600 });
    const goal = goalOf(view, mind);
    bot.story = goal === 'village' ? view.me.truth : makeStory(view, goal, mind, rng);
    if (goal === 'scapegoat' && rng.next() < 0.6) act({ type: 'say', text: line('goat', rng) });
    act(bot.story);
    return undefined;
  },

  accuse({ view, rng, do: act }) {
    const mind = infer(view, rng);
    const goal = goalOf(view, mind);
    const target = chooseTarget(view, goal, mind, rng);
    const chance = target ? mind.wolf[target] ?? 0 : 0;
    const used = view.log.map((e) => e.text);
    const say = (kind, name) => { if (view.comms.canText) act({ type: 'say', text: line(kind, rng, name, used) }); };
    // 沒有懷疑的人時也會開口：問還沒表態的真人，或說說想法
    const chat = () => {
      const quiet = others(view).filter((p) => !p.isBot && !p.claim && !p.silenced);
      if (quiet.length && rng.next() < 0.5) say('ask', rng.pick(quiet).name);
      else say('unsure');
    };
    if (!target || (goal === 'village' && chance < 0.3)) {
      if (goal === 'village' && mind.clear > 0.5) say('peace'); else chat();
      return;
    }
    if (view.players.find((p) => p.id === view.me.id).point !== target) act({ type: 'point', target: slot(target) });
    if (rng.next() < 0.7) say(chance > 0.75 ? 'sure' : 'accuse', nameIn(view, target)); else chat();
  },

  whisper({ view, rng, do: act }) {
    if (!view.comms.whispersLeft || !view.comms.audience.length) return;
    const mind = infer(view, rng, { steps: 800 });
    const target = chooseTarget(view, goalOf(view, mind), mind, rng);
    const friends = view.comms.audience.filter((id) => id !== target);
    if (!target || !friends.length) return;
    const to = friends.sort((a, b) => (mind.wolf[a] ?? 0) - (mind.wolf[b] ?? 0))[0];
    act({ type: 'whisper', to, text: line('whisper', rng, nameIn(view, target)) });
  },

  reply({ view, rng, bot, detail, do: act }) {
    if (!view.comms.canText) return;
    if (!detail.to && detail.kind === 'answer' && detail.topic === 'suspect') { DO.accuse({ view, rng, do: act }); return; }
    if (detail.to && view.comms.whispersLeft && view.comms.audience.includes(detail.to)) {
      act({ type: 'whisper', to: detail.to, text: line('answer', rng) });
      return;
    }
    const told = readClaims(view)[view.me.id];
    if (!told) {
      DO.claim({ view, rng, bot, do: act });
      bot.plan = bot.plan.filter((p) => p.what !== 'claim');
    } else if (detail.kind === 'answer' && detail.topic === 'self') act(bot.story ?? { type: 'claim', ...told }); // 再說一次自己是誰
    else act({ type: 'say', text: line(detail.kind, rng) });
  },

  // 對真人剛說的話表態：信、懷疑，或再想想
  react({ view, rng, detail, do: act }) {
    if (!view.comms.canText) return;
    const mind = infer(view, rng);
    const wolfish = (id) => mind.wolf[id] ?? 0;
    const { about, accuse } = detail;
    const used = view.log.map((e) => e.text);
    const say = (kind, id) => act({ type: 'say', text: line(kind, rng, nameIn(view, id), used) });
    // 狼會順著指控好人的話，替同伴擋
    const helpful = goalOf(view, mind) === 'wolf' ? (id) => 1 - wolfish(id) : wolfish;
    if (accuse && accuse !== view.me.id && helpful(accuse) > 0.5) say('agree', accuse);
    else if (isWolf(readClaims(view)[about]?.role ?? 'villager')) say('confess', about);
    else if (helpful(about) > 0.5) say('doubt', about);
    else if (accuse) say('listen', accuse);
    else say('trust', about);
  },

  vote({ view, rng, do: act }) {
    const mind = infer(view, rng, { steps: 2500 });
    const goal = goalOf(view, mind);
    const target = chooseTarget(view, goal, mind, rng);
    const calm = goal === 'village' && (!target || mind.clear > 0.5);
    act({ type: 'pick', targets: [calm ? PEACE : target ? slot(target) : PEACE] });
  },
};

function chooseTap(view, ability, targets, rng) {
  const wolves = view.reveals.filter((r) => r.kind === 'pack' || r.kind === 'masters').flatMap((r) => r.targets);
  const outsiders = targets.filter((t) => !wolves.includes(t));
  const pool = targets.filter((t) => t.startsWith('c:'));
  const people = targets.filter((t) => t.startsWith('p:'));
  if (ability === 'see') return rng.pick(rng.next() < 0.7 || !pool.length ? people : pool);
  if (['sniff', 'hush', 'omen', 'lantern'].includes(ability) && outsiders.length) return rng.pick(outsiders);
  if (ability === 'suspect') {
    // 已經知道是好人的就不猜
    const open = targets.filter((t) => { const k = view.players.find((p) => slot(p.id) === t)?.known; return !k || isWolf(k); });
    const sure = open.filter((t) => isWolf(view.players.find((p) => slot(p.id) === t).known ?? 'villager'));
    return rng.pick(sure.length ? sure : open.length ? open : targets);
  }
  return rng.pick(targets);
}

function chooseTarget(view, goal, mind, rng) {
  const accusations = readAccusations(view);
  const heat = {};
  for (const [from, to] of Object.entries(accusations)) {
    if (from !== view.me.id) heat[to] = (heat[to] ?? 0) + (1 - (mind.wolf[from] ?? 0));
  }
  const n = view.players.length;
  const list = others(view).map((p) => p.id);
  let rate;
  if (goal === 'village') {
    rate = (id) => (mind.wolf[id] ?? 0) - 0.8 * (mind.goat[id] ?? 0) + 0.5 * (heat[id] ?? 0) / n;
  } else if (goal === 'wolf') {
    const crowd = infer(view, rng, { mine: false, steps: 800 }); // 猜大家怎麼想，把票帶過去
    rate = (id) => (crowd.wolf[id] ?? 0) + (heat[id] ?? 0) / n - 3 * (mind.wolf[id] ?? 0) - (mind.goat[id] ?? 0);
  } else rate = () => rng.next(); // 皮匠亂指一通
  const ranked = list.map((id) => [rate(id) + rng.next() * 0.04, id]).sort((a, b) => b[0] - a[0]);
  if (goal === 'wolf' && (mind.wolf[ranked[0][1]] ?? 0) > 0.9) return null; // 只剩同伴可投
  return ranked[0][1];
}

// 編一個說得通的假身分
function makeStory(view, goal, mind, rng) {
  const me = view.me;
  // 原本是村民、後來變成狼的人：身分照說，只藏住結果
  if (goal === 'wolf' && teamOf(me.initial) === 'village' && me.truth) {
    const cover = { ...me.truth };
    if (me.initial === 'thief') cover.result = harmless(view, rng);
    if (me.initial === 'insomniac') cover.result = 'insomniac';
    return cover;
  }
  const taken = {};
  for (const c of Object.values(mind.claims)) taken[c.role] = (taken[c.role] ?? 0) + 1;
  const total = {};
  for (const role of view.deck) total[role] = (total[role] ?? 0) + 1;
  const sure = view.pool.map((c) => c.known).filter((r) => r && teamOf(r) === 'village');
  const usable = Object.keys(total).filter((r) => teamOf(r) === 'village' && !['twins', 'rooster'].includes(r) && (taken[r] ?? 0) < total[r]);
  const safe = usable.filter((r) => sure.includes(r));
  const role = safe.length ? rng.pick(safe) : usable.length ? rng.pick(usable) : rng.pick(view.deck.filter((r) => teamOf(r) === 'village'));
  return { type: 'claim', role, ...fakeProof(view, role, mind, rng) };
}

function harmless(view, rng) {
  const plain = view.deck.filter((r) => teamOf(r) === 'village' && !['twins', 'rooster', 'thief'].includes(r));
  return plain.length ? rng.pick(plain) : 'villager';
}

function fakeProof(view, role, mind, rng) {
  const rivals = rng.shuffle(others(view).filter((p) => (mind.wolf[p.id] ?? 0) < 0.8).map((p) => slot(p.id)));
  const anyone = rivals.length ? rivals : others(view).map((p) => slot(p.id));
  switch (role) {
    case 'seer': {
      const seen = view.pool.find((c) => c.known);
      if (seen && rng.next() < 0.5) return { targets: [seen.target], result: seen.known };
      const target = anyone[0];
      const said = mind.claims[target.slice(2)]?.role;
      const frame = rng.next() < 0.45;
      return { targets: [target], result: frame ? view.deck.find(isWolf) : said && teamOf(said) === 'village' ? said : harmless(view, rng) };
    }
    case 'thief': {
      const said = mind.claims[anyone[0].slice(2)]?.role;
      return { targets: [anyone[0]], result: said && teamOf(said) === 'village' ? said : harmless(view, rng) };
    }
    case 'trickster': return anyone.length > 1 ? { targets: anyone.slice(0, 2) } : { targets: [] };
    case 'drunk': return { targets: [rng.pick(view.pool).target] };
    case 'insomniac': return { targets: [], result: 'insomniac' };
    case 'bellringer': return { targets: [], result: rng.int(3) };
    case 'alchemist': return anyone.length > 1 ? { targets: anyone.slice(0, 2), result: rng.pick(['same', 'different']) } : { targets: [] };
    default: return { targets: [] };
  }
}

