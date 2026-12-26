// 多夜玩法的電腦玩家。只看自己的 view 做決定，和真人拿到一樣多的資訊。
import { isWolf } from './abilities.js';
import { PEACE } from './judge.js';
import { inferLong, readLongClaims } from './longBelief.js';
import { line, readText } from './speech.js';

const SECOND = 1000;
const slot = (id) => `p:${id}`;
const between = (rng, a, b) => a + rng.next() * (b - a);
const GODS = ['seer', 'witch', 'guard', 'hunter'];

export function planLongBots(s, rng, now, only) {
  s.bots ??= {};
  const speakers = s.phase === 'day' ? rng.shuffle(s.players.filter((p) => p.isBot && !(p.id in s.out))).map((p) => p.id) : [];
  for (const p of s.players) {
    if (only && !only.includes(p.id)) continue;
    if (!p.isBot) { delete s.bots[p.id]; continue; }
    const bot = s.bots[p.id] ??= { plan: [], replies: 0, story: null, sayRole: false };
    if (s.phase === 'deal') Object.assign(bot, { story: null, sayRole: false });
    if (s.phase === 'day') bot.replies = 0;
    bot.plan = [];
    if (p.id in s.out && !(s.step?.kind === 'shot' && s.step.by === p.id)) continue;
    const left = s.endsAt === null ? s.times[s.phase] ?? 0 : s.endsAt - now;
    const quick = s.pace === 'wait';
    const add = (what, a, b) => bot.plan.push({ what, at: now + between(rng, Math.min(a, left * 0.3), Math.min(b, left * 0.8)) });
    if (s.step?.kind === 'tap') add('tap', quick ? 300 : 1.5 * SECOND, quick ? SECOND : 6 * SECOND);
    else if (s.step?.kind === 'shot' && s.step.by === p.id) add('tap', 2 * SECOND, 4 * SECOND);
    else if (s.phase === 'vote') add('vote', SECOND, quick ? 3 * SECOND : 12 * SECOND);
    else if (s.phase === 'day') {
      // 輪流開口：先有線索的人說，再輪流說想法，直到快投票
      const n = speakers.length;
      const seat = speakers.indexOf(p.id);
      const gap = Math.min(4 * SECOND, (left * 0.35) / n);
      bot.plan.push({ what: 'open', at: now + gap * (0.4 + seat + rng.next() * 0.3) });
      const rounds = Math.max(1, Math.round(left / (75 * SECOND)));
      const slice = (left * 0.94 - gap * (n + 1)) / (rounds * n);
      for (let i = 0; i < rounds; i++) {
        const at = gap * (n + 1) + slice * (i * n + seat);
        bot.plan.push({ what: 'accuse', at: now + at + slice * rng.next() });
      }
    }
    bot.plan.sort((a, b) => a.at - b.at);
  }
}

export function runLongBots(s, rng, now, act, viewFor) {
  let busy = false;
  const limit = Math.min(now, s.endsAt ?? now);
  for (const [id, bot] of Object.entries(s.bots ?? {})) {
    if (!bot.plan.length || bot.plan[0].at > limit) continue;
    const { what, at, ...detail } = bot.plan.shift();
    busy = true;
    DO[what]({ view: viewFor(s, id, at), rng, bot, detail, do: (action) => act(id, action, at) });
  }
  return busy;
}

// 真人說話後：被點名的人回答，公開發言還會有人接話
export function longBotsHeard(s, rng, entry, now) {
  if (s.phase !== 'day' || !entry.text || entry.hears) return;
  if (s.players.find((p) => p.id === entry.from)?.isBot) return;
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
    if (!p.isBot || p.id in s.out || (entry.to && entry.to !== p.id)) continue;
    const bot = s.bots[p.id];
    if (bot.replies >= limit) continue;
    const kind = accuse === p.id ? 'defend' : asked.includes(p.id) || entry.to === p.id ? 'answer' : null;
    if (!kind) { free.push(bot); continue; }
    answered = true;
    plan(bot, { what: 'reply', kind, topic }, between(rng, 2, 4) * SECOND);
  }
  if (entry.to) return;
  const count = entry.kind === 'claim' || accuse ? 2 : answered ? 0 : 1;
  rng.shuffle(free).slice(0, count).forEach((bot, i) => {
    plan(bot, { what: 'react', about: entry.from, accuse }, (between(rng, 2, 3) + i * 1.5) * SECOND);
  });
}

const inPlay = (view) => view.players.filter((p) => !p.out && p.id !== view.me.id);
const nameIn = (view, id) => view.players.find((p) => p.id === id).name;
const mateIds = (view) => (isWolf(view.me.role) ? view.players.filter((p) => p.id !== view.me.id && isWolf(p.known ?? 'villager')).map((p) => p.id) : []);
// 還在場的人平均是狼的機率
const baseOf = (view) => view.deck.filter(isWolf).length / Math.max(1, view.players.length - 2);

const DO = {
  tap({ view, rng, do: act }) {
    const target = chooseTap(view, rng);
    act(target ? { type: 'pick', targets: [target] } : { type: 'skip' });
  },

  // 白天第一次開口：預言家報告、狼人可能假裝，其他人先不說身分，免得被狼人盯上
  open({ view, rng, bot, do: act }) {
    const { me, long } = view;
    const claims = readLongClaims(view);
    if (me.role === 'seer') {
      const seen = view.reveals.findLast((r) => r.kind === 'see' && r.round === long.round);
      const rival = Object.entries(claims).some(([id, c]) => id !== me.id && c.role === 'seer');
      if (bot.sayRole || rival || seen?.value === 'wolf' || long.round > 1 || rng.next() < 0.6) { tellRole({ view, rng, bot, do: act }); return; }
    }
    if (isWolf(me.role)) {
      const mates = mateIds(view);
      const covered = mates.some((id) => claims[id]?.role === 'seer');
      // 同伴或自己被查出來，就跳出來搶預言家
      const exposed = Object.entries(claims).some(([, c]) => Object.entries(c.results).some(([x, r]) => r === 'wolf' && (x === me.id || mates.includes(x))));
      if (bot.story === 'seer' || (!bot.story && !covered && exposed && rng.next() < 0.7) || (!bot.story && !covered && rng.next() < (long.round === 1 ? 0.3 : 0.15))) {
        bot.story = 'seer';
        tellRole({ view, rng, bot, do: act });
        return;
      }
    }
    if (me.role === 'witch' && me.truth.result === 'poison') { tellRole({ view, rng, bot, do: act }); return; }
    DO.accuse({ view, rng, do: act });
  },

  accuse({ view, rng, do: act }) {
    const { target, chance } = chooseSuspect(view, rng);
    const used = view.log.map((e) => e.text);
    const say = (kind, name) => act({ type: 'say', text: line(kind, rng, name, used) });
    if (!target || chance < baseOf(view) * 1.15) {
      const quiet = inPlay(view).filter((p) => !p.isBot && !p.claim);
      if (quiet.length && rng.next() < 0.5) say('ask', rng.pick(quiet).name); else say('unsure');
      return;
    }
    if (view.players.find((p) => p.id === view.me.id).point !== target) act({ type: 'point', target: slot(target) });
    if (rng.next() < 0.75) say(chance > 0.8 ? 'sure' : 'accuse', nameIn(view, target)); else say('unsure');
  },

  reply({ view, rng, bot, detail, do: act }) {
    if (detail.kind === 'answer' && detail.topic === 'suspect') { DO.accuse({ view, rng, do: act }); return; }
    // 被懷疑或被問身分，就把身分說出來；說過的只辯解
    if ((detail.kind === 'defend' && !bot.sayRole) || detail.topic === 'self') { tellRole({ view, rng, bot, do: act }); return; }
    act({ type: 'say', text: line(detail.kind, rng) });
  },

  react({ view, rng, detail, do: act }) {
    const { about, accuse } = detail;
    if (view.players.find((p) => p.id === about)?.out) return;
    const { wolf, claims } = inferLong(view);
    const used = view.log.map((e) => e.text);
    const say = (kind, id) => act({ type: 'say', text: line(kind, rng, nameIn(view, id), used) });
    // 狼人順著指控好人的話，替同伴擋
    const doubt = isWolf(view.me.role) ? (id) => 1 - wolf[id] : (id) => wolf[id];
    if (accuse && accuse !== view.me.id && doubt(accuse) > 0.45) say('agree', accuse);
    else if (isWolf(claims[about]?.role ?? 'villager')) say('confess', about);
    else if (doubt(about) > 0.6) say('doubt', about);
    else if (accuse && accuse !== view.me.id) say('listen', accuse);
    else if (claims[about]) say('trust', about);
    else say('unsure', about);
  },

  vote({ view, rng, do: act }) {
    const { target, chance } = chooseSuspect(view, rng);
    // 第一天毫無線索時，好人常常選擇不投
    const blind = !isWolf(view.me.role) && view.long.round === 1 && chance < baseOf(view) * 1.15;
    act({ type: 'pick', targets: [target && !(blind && rng.next() < 0.5) ? slot(target) : PEACE] });
  },
};

// 說出身分。好人說實話，狼人照自己編的故事說
function tellRole({ view, rng, bot, do: act }) {
  bot.sayRole = true;
  if (!isWolf(view.me.role)) { act(view.me.truth); return; }
  const taken = Object.values(readLongClaims(view)).map((c) => c.role);
  bot.story ??= rng.next() < 0.3 ? GODS.find((r) => view.deck.includes(r) && r !== 'seer' && !taken.includes(r)) ?? 'villager' : 'villager';
  if (bot.story !== 'seer') { act({ type: 'claim', role: bot.story }); return; }
  // 假的查驗：多半咬一個好人，偶爾替同伴說好話
  const mates = mateIds(view);
  const pool = inPlay(view).filter((p) => !mates.includes(p.id));
  const seers = pool.filter((p) => readLongClaims(view)[p.id]?.role === 'seer');
  const helped = inPlay(view).filter((p) => mates.includes(p.id));
  if (helped.length && rng.next() < 0.25) act({ type: 'claim', role: 'seer', target: slot(rng.pick(helped).id), result: 'good' });
  else if (pool.length) act({ type: 'claim', role: 'seer', target: slot(rng.pick(seers.length ? seers : pool).id), result: seers.length || rng.next() < 0.6 ? 'wolf' : 'good' });
}

// 好人找最像狼的；狼人找大家最懷疑的好人，把票帶過去
function chooseSuspect(view, rng) {
  const evil = isWolf(view.me.role);
  const mates = mateIds(view);
  const { wolf } = inferLong(view, { mine: !evil });
  const heat = {};
  for (const p of view.players) if (p.point && p.id !== view.me.id) heat[p.point] = (heat[p.point] ?? 0) + (evil ? 1 : 1 - wolf[p.id]);
  const n = view.long.left;
  const list = inPlay(view);
  const ranked = list.map((p) => [wolf[p.id] + 0.35 * (heat[p.id] ?? 0) / n - (mates.includes(p.id) ? 0.3 : 0) + rng.next() * (evil ? 0.05 : 0.3), p.id])
    .sort((a, b) => b[0] - a[0]);
  const target = ranked[0]?.[1];
  return target ? { target, chance: wolf[target] } : { target: null, chance: 0 };
}

function chooseTap(view, rng) {
  const { ability, targets, mates, victim, heal } = view.prompt;
  if (!targets.length) return null;
  const evil = isWolf(view.me.role);
  const claims = readLongClaims(view);
  const claimed = (t) => claims[t.slice(2)]?.role;
  const { wolf } = inferLong(view, { mine: !evil || ability !== 'bite' });
  const heatOf = (t) => wolf[t.slice(2)];
  const top = (rate) => [...targets].sort((a, b) => rate(b) - rate(a))[0];
  const noise = () => rng.next() * 0.3;
  switch (ability) {
    case 'bite': {
      const friend = Object.values(mates ?? {})[0];
      if (friend && targets.includes(friend)) return friend;
      // 先咬查得到人的，再咬看起來最清白的
      return top((t) => (claimed(t) === 'seer' ? 2 : GODS.includes(claimed(t)) ? 1 : 0) - heatOf(t) + noise() * 2);
    }
    case 'see': return top((t) => -Math.abs(heatOf(t) - 0.5) + noise());
    case 'guard': return top((t) => (claimed(t) === 'seer' ? 2 : claimed(t) === 'witch' ? 1 : 0) - 2 * heatOf(t) + noise());
    case 'potion': {
      if (heal && heatOf(victim) < 0.6 && (claimed(victim) === 'seer' || rng.next() < 0.55)) return victim;
      const worst = [...targets].filter((t) => t !== victim).sort((a, b) => heatOf(b) - heatOf(a))[0];
      return worst && heatOf(worst) > 0.8 && rng.next() < 0.6 ? worst : null;
    }
    case 'shoot': {
      const best = top(heatOf);
      return heatOf(best) >= baseOf(view) ? best : null;
    }
    case 'suspect': return top((t) => heatOf(t) + noise());
    case 'omen': return top((t) => heatOf(t) + noise());
    case 'sniff': return rng.pick(targets.filter((t) => !mateIds(view).includes(t.slice(2))));
    default: return rng.pick(targets);
  }
}
