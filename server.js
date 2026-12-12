// Quick Quiz - demo server
// Scores live in memory, so the leaderboard resets when the app restarts. That is fine for a demo.
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const quizzes = [
  {
    id: "git-basics",
    title: "Git and GitHub basics",
    blurb: "Five questions on saving and sharing code.",
    questions: [
      {
        q: "What is a repository (repo)?",
        options: ["A folder where your project and its history are stored", "A type of computer", "A programming language", "A web browser"],
        answer: 0,
        why: "A repo holds your project files and the full history of changes.",
      },
      {
        q: "What does a commit do?",
        options: ["Deletes the project", "Saves a snapshot of your changes", "Opens a website", "Sends an email"],
        answer: 1,
        why: "A commit records a snapshot with a message describing what changed.",
      },
      {
        q: "What is a branch?",
        options: ["A separate line of work you can change safely", "A backup hard drive", "A password", "A bug"],
        answer: 0,
        why: "Branches let you try changes without touching the main version.",
      },
      {
        q: "What is a pull request?",
        options: ["A request to download Windows", "A way to propose changes and get them reviewed before merging", "A tool for deleting branches", "A GitHub login page"],
        answer: 1,
        why: "A pull request asks teammates to review your branch before it joins main.",
      },
      {
        q: "What does merging do?",
        options: ["Combines changes from one branch into another", "Closes your account", "Makes the app faster", "Prints the code"],
        answer: 0,
        why: "Merging brings the work from a branch into another branch, often main.",
      },
    ],
  },
  {
    id: "cloud-basics",
    title: "Cloud in plain words",
    blurb: "Five questions on what the cloud really is.",
    questions: [
      {
        q: "What is 'the cloud'?",
        options: ["Weather data", "Computers in data centres that you use over the internet", "A kind of USB drive", "A phone setting"],
        answer: 1,
        why: "The cloud means renting computing power and storage over the internet.",
      },
      {
        q: "What does 'deploy' mean?",
        options: ["Delete an app", "Make an app available for people to use", "Rename an app", "Draw an app design"],
        answer: 1,
        why: "Deploying publishes your app so others can open it through a link.",
      },
      {
        q: "Why do teams use version control like Git?",
        options: ["To track changes and work together safely", "To make photos sharper", "To speed up Wi-Fi", "To write emails"],
        answer: 0,
        why: "It keeps history and lets many people work on the same code.",
      },
      {
        q: "What is CI/CD in simple terms?",
        options: ["A cooking method", "Automatically testing and releasing code changes", "A type of cable", "A social network"],
        answer: 1,
        why: "CI/CD automates testing and releasing, so updates reach users quickly and safely.",
      },
      {
        q: "What is a secret (like an API key) in an app?",
        options: ["A private value that should not be shared publicly", "A hidden game level", "A slow server", "A colour code"],
        answer: 0,
        why: "Secrets are passwords and keys. Keep them out of public code.",
      },
    ],
  },
];

const leaderboard = [
  { name: "Aarav", quizId: "git-basics", score: 5, total: 5, at: Date.now() - 600000 },
  { name: "Meera", quizId: "cloud-basics", score: 4, total: 5, at: Date.now() - 300000 },
];

const findQuiz = (id) => quizzes.find((z) => z.id === id);

app.get("/api/quizzes", (req, res) => {
  res.json(quizzes.map((z) => ({ id: z.id, title: z.title, blurb: z.blurb, count: z.questions.length })));
});

// Questions are sent without the answers, so learners cannot peek.
app.get("/api/quizzes/:id/questions", (req, res) => {
  const quiz = findQuiz(req.params.id);
  if (!quiz) return res.status(404).json({ error: "Quiz not found" });
  res.json({
    id: quiz.id,
    title: quiz.title,
    questions: quiz.questions.map((x) => ({ q: x.q, options: x.options })),
  });
});

app.post("/api/quizzes/:id/submit", (req, res) => {
  const quiz = findQuiz(req.params.id);
  if (!quiz) return res.status(404).json({ error: "Quiz not found" });
  const picked = Array.isArray(req.body.answers) ? req.body.answers : [];
  const name = String(req.body.name || "").trim().slice(0, 30) || "Guest";
  const review = quiz.questions.map((x, i) => ({
    q: x.q,
    picked: picked[i],
    correct: x.answer,
    isRight: picked[i] === x.answer,
    correctText: x.options[x.answer],
    why: x.why,
  }));
  const score = review.filter((r) => r.isRight).length;
  leaderboard.push({ name, quizId: quiz.id, score, total: quiz.questions.length, at: Date.now() });
  res.json({ name, score, total: quiz.questions.length, review });
});

app.get("/api/leaderboard", (req, res) => {
  const top = [...leaderboard]
    .sort((a, b) => b.score - a.score || b.at - a.at)
    .slice(0, 8)
    .map((e) => ({ name: e.name, score: e.score, total: e.total, quiz: findQuiz(e.quizId).title }));
  res.json(top);
});

app.get("/api/quizzes/:id/leaderboard", (req, res) => {
  const quiz = findQuiz(req.params.id);
  if (!quiz) return res.status(404).json({ error: "Quiz not found" });

  const top = leaderboard
    .filter((entry) => entry.quizId === quiz.id)
    .sort((a, b) => b.score - a.score || b.at - a.at)
    .slice(0, 8)
    .map((entry) => ({ name: entry.name, score: entry.score, total: entry.total, quiz: quiz.title }));

  res.json(top);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => console.log("Quick Quiz running on port " + PORT));
