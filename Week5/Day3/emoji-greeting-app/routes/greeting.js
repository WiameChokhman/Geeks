const express = require("express");
const router = express.Router();

// List of available emojis
const emojis = ["😀", "🎉", "🌟", "🎈", "👋"];

// Helper to prevent XSS when injecting user input into HTML
function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Reusable HTML layout wrapper
function renderPage(content) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Emoji Greeting App</title>
      <style>
        * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
        body {
          margin: 0;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f3f4f6;
          padding: 1rem;
        }
        .card {
          background: #ffffff;
          width: 100%;
          max-width: 420px;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          border: 1px solid #e5e7eb;
        }
        h1 { margin-top: 0; font-size: 1.5rem; color: #111827; text-align: center; }
        label { display: block; font-weight: 600; margin-bottom: 0.5rem; color: #374151; }
        input[type="text"] {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 1rem;
          margin-bottom: 1.25rem;
        }
        input[type="text"]:focus { outline: 2px solid #2563eb; border-color: transparent; }
        .emoji-grid {
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }
        .emoji-option {
          flex: 1;
          cursor: pointer;
          text-align: center;
        }
        .emoji-option input { display: none; }
        .emoji-option span {
          display: block;
          font-size: 1.75rem;
          padding: 0.5rem;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          transition: all 0.15s ease;
        }
        .emoji-option input:checked + span {
          border-color: #2563eb;
          background: #eff6ff;
          transform: scale(1.06);
        }
        button, .btn-back {
          display: block;
          width: 100%;
          padding: 0.75rem;
          background: #2563eb;
          color: #ffffff;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          text-align: center;
          text-decoration: none;
        }
        button:hover, .btn-back:hover { background: #1d4ed8; }
        .error {
          background: #fef2f2;
          color: #b91c1c;
          border: 1px solid #fecaca;
          padding: 0.75rem;
          border-radius: 8px;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }
        .greeting-box { text-align: center; }
        .big-emoji { font-size: 4rem; margin: 0.5rem 0; }
        .greeting-text { font-size: 1.35rem; color: #1f2937; margin-bottom: 1.5rem; }
      </style>
    </head>
    <body>
      <div class="card">${content}</div>
    </body>
    </html>
  `;
}

// GET / -> Display the form
router.get("/", (req, res) => {
  const emojiOptionsHtml = emojis
    .map(
      (emoji, index) => `
      <label class="emoji-option">
        <input type="radio" name="emoji" value="${emoji}" ${index === 0 ? "checked" : ""} />
        <span>${emoji}</span>
      </label>
    `
    )
    .join("");

  res.send(
    renderPage(`
      <h1>Emoji Greeting</h1>
      <form action="/greet" method="POST">
        <label for="name">Your Name</label>
        <input type="text" id="name" name="name" placeholder="Enter your name..." required />

        <label>Choose an Emoji</label>
        <div class="emoji-grid">
          ${emojiOptionsHtml}
        </div>

        <button type="submit">Generate Greeting</button>
      </form>
    `)
  );
});

// POST /greet -> Validate and display personalized greeting
router.post("/greet", (req, res) => {
  const rawName = req.body.name || "";
  const trimmedName = rawName.trim();
  const selectedEmoji = emojis.includes(req.body.emoji) ? req.body.emoji : emojis[0];

  // Server-side validation for empty/whitespace-only names
  if (!trimmedName) {
    const emojiOptionsHtml = emojis
      .map(
        (emoji, index) => `
        <label class="emoji-option">
          <input type="radio" name="emoji" value="${emoji}" ${index === 0 ? "checked" : ""} />
          <span>${emoji}</span>
        </label>
      `
      )
      .join("");

    return res.status(400).send(
      renderPage(`
        <h1>Emoji Greeting</h1>
        <div class="error">Please enter your name before submitting.</div>
        <form action="/greet" method="POST">
          <label for="name">Your Name</label>
          <input type="text" id="name" name="name" placeholder="Enter your name..." required />

          <label>Choose an Emoji</label>
          <div class="emoji-grid">
            ${emojiOptionsHtml}
          </div>

          <button type="submit">Generate Greeting</button>
        </form>
      `)
    );
  }

  const safeName = escapeHtml(trimmedName);

  res.send(
    renderPage(`
      <div class="greeting-box">
        <div class="big-emoji">${selectedEmoji}</div>
        <p class="greeting-text">Hello, <strong>${safeName}</strong>! Welcome! ${selectedEmoji}</p>
        <a href="/" class="btn-back">Create Another Greeting</a>
      </div>
    `)
  );
});

module.exports = router;