import { sampleHabits, toggle, currentStreak, bestStreak, rate, grid, addDays, day, weekday } from './src/habits.js';
const $ = (id) => document.getElementById(id), KEY = 'streaks-v1', today = day(new Date());
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
let habits = JSON.parse(localStorage.getItem(KEY) || 'null') || sampleHabits(today);
const save = () => localStorage.setItem(KEY, JSON.stringify(habits));
function draw() {
  $('today').textContent = DOW[weekday(today)] + ' ' + today;
  $('list').innerHTML = habits.map((h) => {
    const g = grid(h, today, 20), pad = weekday(g[0].date), done = h.done.includes(today);
    return `<article class="habit"><div><h2>${h.name}</h2><div class="meta"><span><b>${currentStreak(h, today)}</b> day streak</span><span>best <b>${bestStreak(h)}</b></span><span><b>${rate(h, addDays(today, -29), today)}%</b> last 30 days</span></div></div>
<button class="check ${done ? 'done' : ''}" data-id="${h.id}" aria-label="Mark today">✓</button>
<div class="heat">${'<i style="visibility:hidden"></i>'.repeat(pad)}${g.map((c) => `<i class="${c.done ? 'on' : c.due ? '' : 'skip'}" title="${c.date}"></i>`).join('')}</div></article>`;
  }).join('');
}
$('list').onclick = (e) => { const b = e.target.closest('.check'); if (!b) return; habits = habits.map((h) => (h.id === b.dataset.id ? toggle(h, today) : h)); save(); draw(); };
$('theme').onclick = () => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? '' : 'dark'; };
draw(); window.__ready = true;
