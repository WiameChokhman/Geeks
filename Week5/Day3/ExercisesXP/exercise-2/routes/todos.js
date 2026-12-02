const express = require('express');
const router = express.Router();

// Base de données temporaire en mémoire
let todos = [];
let nextId = 1;

// GET /todos — récupérer toutes les tâches
router.get('/', (req, res) => {
  res.status(200).json(todos);
});

// GET /todos/:id — récupérer une tâche par ID
router.get('/:id', (req, res) => {
  const todo = todos.find(item => item.id === Number(req.params.id));
  if (!todo) {
    return res.status(404).json({ message: 'Tâche introuvable.' });
  }
  res.status(200).json(todo);
});

// POST /todos — créer une tâche
router.post('/', (req, res) => {
  const { title } = req.body;
  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'Le champ title est obligatoire.' });
  }

  const todo = {
    id: nextId++,
    title: title.trim(),
    completed: false
  };

  todos.push(todo);
  res.status(201).json(todo);
});

// PUT /todos/:id — modifier une tâche
router.put('/:id', (req, res) => {
  const todo = todos.find(item => item.id === Number(req.params.id));
  if (!todo) {
    return res.status(404).json({ message: 'Tâche introuvable.' });
  }

  const { title, completed } = req.body;

  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ message: 'Le champ title doit être une chaîne non vide.' });
    }
    todo.title = title.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ message: 'Le champ completed doit être un booléen.' });
    }
    todo.completed = completed;
  }

  res.status(200).json(todo);
});

// DELETE /todos/:id — supprimer une tâche
router.delete('/:id', (req, res) => {
  const index = todos.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'Tâche introuvable.' });
  }

  const deletedTodo = todos.splice(index, 1)[0];
  res.status(200).json({ message: 'Tâche supprimée avec succès.', todo: deletedTodo });
});

module.exports = router;
