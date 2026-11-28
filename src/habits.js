export const day = (d) => (typeof d === 'string' ? d : d.toISOString().slice(0, 10));
export function addDays(d, n) { const t = new Date(day(d) + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }
export const weekday = (d) => new Date(day(d) + 'T00:00:00Z').getUTCDay();
export function isDue(h, d) { return !h.days || h.days.length === 0 || h.days.includes(weekday(d)); }
export function toggle(h, d) { const s = new Set(h.done); s.has(d) ? s.delete(d) : s.add(d); return { ...h, done: [...s].sort() }; }
export function currentStreak(h, today) {
  const done = new Set(h.done); let d = today, n = 0;
  if (isDue(h, d) && !done.has(d)) d = addDays(d, -1);
  for (let i = 0; i < 4000; i++) {
    if (!isDue(h, d)) { d = addDays(d, -1); continue; }
    if (!done.has(d)) break;
    n++; d = addDays(d, -1);
  }
  return n;
}
export function bestStreak(h) {
  if (!h.done.length) return 0; const done = new Set(h.done); const first = h.done[0], last = h.done.at(-1); let best = 0, run = 0;
  for (let d = first; d <= last; d = addDays(d, 1)) { if (!isDue(h, d)) continue; if (done.has(d)) best = Math.max(best, ++run); else run = 0; }
  return best;
}
export function rate(h, from, to) {
  let due = 0, ok = 0; const done = new Set(h.done);
  for (let d = from; d <= to; d = addDays(d, 1)) if (isDue(h, d)) { due++; if (done.has(d)) ok++; }
  return due ? Math.round((ok / due) * 100) : 0;
}
export function grid(h, today, weeks = 12) {
  const start = addDays(today, -(weeks * 7 - 1) - weekday(today) + 6 - 6), done = new Set(h.done), out = [];
  for (let d = addDays(today, -(weeks * 7 - 1)); d <= today; d = addDays(d, 1)) out.push({ date: d, done: done.has(d), due: isDue(h, d) });
  return out;
}
export const sampleHabits = (today) => {
  const mk = (name, days, pattern) => ({ id: name.toLowerCase().replace(/\W+/g, '-'), name, days, done: pattern.map((o) => addDays(today, -o)).sort() });
  const run = (n, skip = []) => Array.from({ length: n }, (_, i) => i).filter((i) => !skip.includes(i));
  return [mk('Read 20 pages', [], run(40, [9, 10, 23, 24, 25])), mk('Morning walk', [1, 2, 3, 4, 5], run(60, [6, 7, 13, 14, 20, 21, 27, 28, 8, 15, 22, 29, 30, 31, 41, 42].filter((x) => x % 2 === 0))), mk('Write code', [], run(22, [5, 12, 13])), mk('Stretch', [], run(8))];
};
