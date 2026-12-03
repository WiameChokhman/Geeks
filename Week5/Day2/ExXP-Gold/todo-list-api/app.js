
const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

// In-memory database
let todos = [];
let nextId = 1;

// CREATE TODO
app.post("/api/todos", (req, res) => {
  const { title, completed = false } = req.body;

  if (!title || typeof title !== "string") {
    return res.status(400).json({
      message: "Title is required"
    });
  }

  if (typeof completed !== "boolean") {
    return res.status(400).json({
      message: "Completed must be a boolean"
    });
  }

  const newTodo = {
    id: nextId++,
    title,
    completed
  };

  todos.push(newTodo);

  res.status(201).json(newTodo);
});

// GET ALL TODOS
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

// GET ONE TODO
app.get("/api/todos/:id", (req, res) => {
  const todo = todos.find(
    todo => todo.id === Number(req.params.id)
  );

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found"
    });
  }

  res.json(todo);
});

// UPDATE TODO
app.put("/api/todos/:id", (req, res) => {
  const todo = todos.find(
    todo => todo.id === Number(req.params.id)
  );

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found"
    });
  }

  const { title, completed } = req.body;

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Invalid title"
      });
    }
    todo.title = title.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({
        message: "Invalid completed value"
      });
    }
    todo.completed = completed;
  }

  res.json(todo);
});

// DELETE TODO
app.delete("/api/todos/:id", (req, res) => {
  const index = todos.findIndex(
    todo => todo.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Todo not found"
    });
  }

  const deletedTodo = todos.splice(index, 1);

  res.json({
    message: "Todo deleted successfully",
    todo: deletedTodo[0]
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
