
const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 5000;

app.use(express.json());

const API_URL = "https://jsonplaceholder.typicode.com";

// GET: Retrieve all posts
app.get("/api/posts", async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/posts`);
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving posts" });
  }
});

// GET: Retrieve one post
app.get("/api/posts/:id", async (req, res) => {
  try {
    const response = await axios.get(
      `${API_URL}/posts/${req.params.id}`
    );

    if (!response.data.id) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving post" });
  }
});

// POST: Create a post
app.post("/api/posts", async (req, res) => {
  try {
    const { title, body, userId } = req.body;

    if (!title || !body || !userId) {
      return res.status(400).json({
        message: "title, body and userId are required"
      });
    }

    const response = await axios.post(`${API_URL}/posts`, {
      title,
      body,
      userId
    });

    res.status(201).json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error creating post" });
  }
});

// PUT: Update a post
app.put("/api/posts/:id", async (req, res) => {
  try {
    const { title, body, userId } = req.body;

    const response = await axios.put(
      `${API_URL}/posts/${req.params.id}`,
      { title, body, userId }
    );

    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error updating post" });
  }
});

// DELETE: Delete a post
app.delete("/api/posts/:id", async (req, res) => {
  try {
    await axios.delete(`${API_URL}/posts/${req.params.id}`);

    res.status(200).json({
      message: "Post deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: "Error deleting post" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
