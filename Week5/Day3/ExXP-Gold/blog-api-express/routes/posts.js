const express = require("express");
const router = express.Router();

// In-memory storage. Posts are reset when the server restarts.
let posts = [];
let nextId = 1;

function validatePostInput(body, isUpdate = false) {
  const errors = [];

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return ["Request body must be a JSON object."];
  }

  const fields = ["title", "content"];

  for (const field of fields) {
    // On PUT, both fields are required. On POST, both are also required.
    if (typeof body[field] !== "string" || body[field].trim() === "") {
      errors.push(`${field} is required and must be a non-empty string.`);
    }
  }

  return errors;
}

function findPostIndex(id) {
  return posts.findIndex((post) => post.id === Number(id));
}

// GET /posts - Retrieve all blog posts
router.get("/", (req, res) => {
  res.status(200).json(posts);
});

// GET /posts/:id - Retrieve one blog post
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Post ID must be a positive integer." });
  }

  const post = posts.find((item) => item.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found." });
  }

  res.status(200).json(post);
});

// POST /posts - Create a blog post
router.post("/", (req, res) => {
  const errors = validatePostInput(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const newPost = {
    id: nextId++,
    title: req.body.title.trim(),
    content: req.body.content.trim(),
    timestamp: new Date().toISOString()
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// PUT /posts/:id - Update a blog post
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Post ID must be a positive integer." });
  }

  const postIndex = findPostIndex(id);

  if (postIndex === -1) {
    return res.status(404).json({ error: "Post not found." });
  }

  const errors = validatePostInput(req.body, true);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  posts[postIndex] = {
    ...posts[postIndex],
    title: req.body.title.trim(),
    content: req.body.content.trim(),
    timestamp: new Date().toISOString()
  };

  res.status(200).json(posts[postIndex]);
});

// DELETE /posts/:id - Delete a blog post
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Post ID must be a positive integer." });
  }

  const postIndex = findPostIndex(id);

  if (postIndex === -1) {
    return res.status(404).json({ error: "Post not found." });
  }

  const deletedPost = posts.splice(postIndex, 1)[0];
  res.status(200).json({
    message: "Post deleted successfully.",
    post: deletedPost
  });
});

module.exports = router;
