# Streaks

Check off habits day by day and watch the streak grow. Each habit can have its own weekdays, so a Monday to Friday habit is not broken by the weekend.

![Streaks](docs/screenshots/habits.png)

## Logic
`src/habits.js` works on plain date strings in UTC, so there are no time zone surprises. The current streak counts back from today and does not break if today is not done yet. Days a habit is not due are skipped, not counted as misses. It also gives the best streak, the 30 day rate and a heat map grid. Data is saved in the browser.

## Tests
Date math across months and years, weekday schedules, toggling, streak edge cases, best streak, rates and the grid.

## Run
```
npm test
npm start   # http://localhost:8813
```
