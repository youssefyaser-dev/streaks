import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, weekday, isDue, toggle, currentStreak, bestStreak, rate, grid, sampleHabits } from '../src/habits.js';

const T = '2026-11-25'; // Wednesday
const h = (done, days = []) => ({ id: 'x', name: 'x', days, done });
test('addDays crosses month and year', () => { assert.equal(addDays('2026-12-31', 1), '2027-01-01'); assert.equal(addDays('2026-03-01', -1), '2026-02-28'); });
test('weekday', () => assert.equal(weekday(T), 3));
test('isDue respects chosen days', () => { assert.equal(isDue(h([], [1, 2]), T), false); assert.equal(isDue(h([], [3]), T), true); assert.equal(isDue(h([]), T), true); });
test('toggle adds, removes and keeps order', () => { let x = toggle(h([]), '2026-11-02'); x = toggle(x, '2026-11-01'); assert.deepEqual(x.done, ['2026-11-01', '2026-11-02']); assert.deepEqual(toggle(x, '2026-11-01').done, ['2026-11-02']); });
test('streak counts back from today', () => assert.equal(currentStreak(h(['2026-11-23', '2026-11-24', T]), T), 3));
test('today not done yet does not break streak', () => assert.equal(currentStreak(h(['2026-11-23', '2026-11-24']), T), 2));
test('a missed day ends the streak', () => assert.equal(currentStreak(h(['2026-11-22', T]), T), 1));
test('days off do not break a weekday habit', () => { const w = h(['2026-11-20', '2026-11-23', '2026-11-24'], [1, 2, 3, 4, 5]); assert.equal(currentStreak(w, T), 3); });
test('best streak finds the longest run', () => assert.equal(bestStreak(h(['2026-11-01', '2026-11-02', '2026-11-04', '2026-11-05', '2026-11-06'])), 3));
test('best streak of empty is zero', () => assert.equal(bestStreak(h([])), 0));
test('rate is percent of due days done', () => assert.equal(rate(h(['2026-11-01', '2026-11-03']), '2026-11-01', '2026-11-04'), 50));
test('rate skips days not due', () => assert.equal(rate(h(['2026-11-23'], [1]), '2026-11-22', '2026-11-25'), 100));
test('grid spans exactly the requested weeks', () => { const g = grid(h([T]), T, 12); assert.equal(g.length, 84); assert.equal(g.at(-1).date, T); assert.equal(g.at(-1).done, true); });
test('sample habits have streaks to show', () => { const s = sampleHabits(T); assert.ok(currentStreak(s[3], T) >= 8); assert.ok(s.every((x) => x.done.length > 0)); });
