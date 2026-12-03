
const express = require("express");
const path = require("path");
const questions = require("./data/questions");

const app = express();
const PORT = 5000;

app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// GET: Retrieve all questions without correct answers
app.get("/api/questions", (req, res) => {
  const publicQuestions = questions.map((q) => ({
    id: q.id,
    question: q.question,
    options: q.options
  }));

  res.json(publicQuestions);
});

// POST: Check an answer
app.post("/api/answer", (req, res) => {
  const { questionId, answer } = req.body;

  if (
    !Number.isInteger(questionId) ||
    !Number.isInteger(answer)
  ) {
    return res.status(400).json({
      message: "Invalid question ID or answer."
    });
  }

  const question = questions.find(
    (q) => q.id === questionId
  );

  if (!question) {
    return res.status(404).json({
      message: "Question not found."
    });
  }

  if (answer < 0 || answer >= question.options.length) {
    return res.status(400).json({
      message: "Invalid answer choice."
    });
  }

  const isCorrect = answer === question.correctAnswer;

  res.json({
    correct: isCorrect,
    correctAnswer: question.correctAnswer,
    explanation: question.explanation
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Quiz Game running at http://localhost:${PORT}`);
});
