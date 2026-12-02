const express = require("express");
const postsRouter = require("./routes/posts");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// Blog post routes
app.use("/posts", postsRouter);

// Handle invalid JSON bodies
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON body." });
  }
  next(err);
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

// General error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Blog API is running at http://localhost:${PORT}`);
});
