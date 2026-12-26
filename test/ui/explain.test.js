import test from 'node:test';
import assert from 'node:assert/strict';
import { whyLine, mineLine, swapLine, outLine } from '../../src/ui/explain.js';
import { decideWinners } from '../../src/engine/judge.js';

const nameOf = (t) => t.replace('p:', '').toUpperCase();
const result = (final, out, more = {}) => ({ final, out, winners: decideWinners(final, out).teams, winnerIds: decideWinners(final, out).winners, ...more });

test('輸贏原因和實際判定一致', () => {
  const why = (f, o) => whyLine(result(f, o), nameOf);
  assert.equal(why({ a: 'werewolf', b: 'seer' }, ['a']), 'A是狼人，被抓到了');
  assert.equal(why({ a: 'werewolf', b: 'seer' }, ['b']), '狼人是A，沒有被抓到');
  assert.equal(why({ a: 'scapegoat', b: 'werewolf' }, ['a']), 'A是皮匠，被投出去就算贏');
  assert.equal(why({ a: 'villager', b: 'seer' }, []), '沒有人是狼人，也沒有投錯好人');
  assert.equal(why({ a: 'villager', b: 'seer' }, ['a']), '沒有人是狼人，卻投錯了好人');
  assert.equal(why({ a: 'minion', b: 'seer' }, ['b']), '沒有狼人，但爪牙騙到大家了');
  assert.equal(why({ a: 'minion', b: 'seer' }, ['a']), '沒有狼人，爪牙被抓到了');
});

test('結果說得出自己的變化、交換與出局', () => {
  const r = result({ a: 'werewolf', b: 'thief' }, ['a'], { initial: { a: 'thief', b: 'werewolf' }, tally: { a: 2 } });
  assert.equal(mineLine(r, 'a'), '你從強盜被換成狼人，狼人這邊，你輸了');
  assert.equal(mineLine(r, 'b'), '你從狼人被換成強盜，村民這邊，你贏了');
  assert.equal(swapLine({ by: 'a', a: 'p:a', b: 'p:b' }, nameOf, r.initial), '強盜A和B交換身分');
  assert.equal(swapLine({ by: 'moon', a: 'p:a', b: 'p:b' }, nameOf), '鏡月把A和B的身分對調');
  assert.deepEqual(outLine(r, nameOf), ['A被投出去了', '拿到 2 票，票數最高']);
});
