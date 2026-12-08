# Quick Quiz

A small quiz web app with a live leaderboard. Pick a quiz, answer five questions, see your score and why each answer is right.

Built as a demo for deploying from GitHub to Replit.

## Run it

```
npm install
npm start
```

Then open http://localhost:3000. On Replit, press **Run**.

## Project layout

| File | What it does |
| --- | --- |
| `server.js` | Express server: quiz questions, scoring and leaderboard API |
| `public/index.html` | The page |
| `public/app.js` | Quiz screens and behaviour |
| `public/styles.css` | Look and feel |

## Notes

- Scores are kept in memory, so the leaderboard resets when the app restarts.
- Add a new quiz by adding an object to the `quizzes` list in `server.js`.
- No secrets or API keys are needed.
