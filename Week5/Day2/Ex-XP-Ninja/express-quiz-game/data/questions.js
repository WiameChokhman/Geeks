
const questions = [
  {
    id: 1,
    question: "What is Node.js?",
    options: [
      "A programming language",
      "A JavaScript runtime",
      "A database",
      "An operating system"
    ],
    correctAnswer: 1,
    explanation: "Node.js is a JavaScript runtime environment."
  },
  {
    id: 2,
    question: "Which command initializes a Node.js project?",
    options: [
      "node start",
      "npm install",
      "npm init",
      "express create"
    ],
    correctAnswer: 2,
    explanation: "npm init creates a package.json file."
  },
  {
    id: 3,
    question: "Which method starts an Express server?",
    options: [
      "app.start()",
      "app.listen()",
      "app.run()",
      "app.open()"
    ],
    correctAnswer: 1,
    explanation: "app.listen() starts the server and listens for requests."
  },
  {
    id: 4,
    question: "Which HTTP method retrieves data?",
    options: [
      "POST",
      "DELETE",
      "GET",
      "PUT"
    ],
    correctAnswer: 2,
    explanation: "GET is used to retrieve resources."
  },
  {
    id: 5,
    question: "What does npm stand for?",
    options: [
      "Node Package Manager",
      "New Programming Method",
      "Node Project Module",
      "Network Package Management"
    ],
    correctAnswer: 0,
    explanation: "npm is the package manager commonly used with Node.js."
  },
  {
    id: 6,
    question: "Which middleware parses JSON request bodies?",
    options: [
      "express.static()",
      "express.json()",
      "express.router()",
      "express.listen()"
    ],
    correctAnswer: 1,
    explanation: "express.json() parses incoming JSON request bodies."
  },
  {
    id: 7,
    question: "Which file contains Node.js project dependencies?",
    options: [
      "index.html",
      "style.css",
      "package.json",
      "server.html"
    ],
    correctAnswer: 2,
    explanation: "package.json stores project metadata and dependencies."
  },
  {
    id: 8,
    question: "Which command installs Express?",
    options: [
      "npm install express",
      "node express",
      "npm express start",
      "express install"
    ],
    correctAnswer: 0,
    explanation: "npm install express installs Express.js."
  },
  {
    id: 9,
    question: "What is Express.js?",
    options: [
      "A database",
      "A Node.js web framework",
      "A CSS library",
      "A browser"
    ],
    correctAnswer: 1,
    explanation: "Express.js is a web framework for Node.js."
  },
  {
    id: 10,
    question: "Which function sends a JSON response?",
    options: [
      "res.json()",
      "res.html()",
      "res.print()",
      "res.sendFile()"
    ],
    correctAnswer: 0,
    explanation: "res.json() sends a JSON response to the client."
  }
];

module.exports = questions;
