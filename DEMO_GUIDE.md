# Demo guide: GitHub and Replit with Quick Quiz

## Demo 1: GitHub to Replit to a live link

1. Show the repo on GitHub. Point out the files and the README.
2. In Replit, open replit.com/import, connect GitHub, choose `quick-quiz`, and select Import.
3. When it finishes, press Run. Take the quiz once and show the leaderboard.
4. Press Deploy (Publish), pick the web app option, and publish.
5. Open the live link on your phone.

## Demo 2: developer change, pull request, merge, then edit in Replit

### Part A: the developer's change on GitHub

1. In the repo, click **main**, type `feature/friendly-results`, and choose **Create branch**.
2. Open `public/app.js` and click the pencil icon to edit.
3. Find this function:

```js
function resultMessage(score, total) {
  return "Quiz complete.";
}
```

4. Replace it with:

```js
function resultMessage(score, total) {
  const ratio = score / total;
  if (ratio === 1) return "Perfect score! You really know this.";
  if (ratio >= 0.6) return "Well done! Check the answers below to learn the rest.";
  return "Good start! Read the answers below and try again.";
}
```

5. Click **Commit changes**, choose to commit to the new branch, and add a short message.
6. Click **Compare & pull request**, write a title such as "Friendly result messages", and select **Create pull request**.
7. Show the "Files changed" tab so learners see the green and red lines.
8. Click **Merge pull request**, then **Confirm merge**.

### Part B: bring it into Replit and keep building

1. In Replit, open the **Git** tool (version control), and pull the latest changes from main.
2. Press Run, finish a quiz, and show the new result message.
3. Ask Replit Agent for a change in plain English, for example:
   - "Add a third quiz called 'Everyday tech' with 5 simple questions."
   - "Add a 15 second timer to each question."
4. Test the change, then commit and push it from the Git tool so it shows up on GitHub.
5. Back on GitHub, refresh the repo and show the new commit from Replit.

## Tips

- Run both demos once before your session.
- If the repo list is empty during import, reconnect GitHub from Git Providers in Replit account settings.
- Scores reset on restart, so take one quiz right before you demo so the leaderboard looks full.
