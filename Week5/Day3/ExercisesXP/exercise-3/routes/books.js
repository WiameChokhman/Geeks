const express = require('express');
const router = express.Router();

// Base de données temporaire en mémoire
let books = [];
let nextId = 1;

// GET /books — récupérer tous les livres
router.get('/', (req, res) => {
  res.status(200).json(books);
});

// GET /books/:id — récupérer un livre par ID
router.get('/:id', (req, res) => {
  const book = books.find(item => item.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ message: 'Livre introuvable.' });
  }
  res.status(200).json(book);
});

// POST /books — ajouter un livre
router.post('/', (req, res) => {
  const { title, author } = req.body;
  if (typeof title !== 'string' || !title.trim() ||
      typeof author !== 'string' || !author.trim()) {
    return res.status(400).json({
      message: 'Les champs title et author sont obligatoires.'
    });
  }

  const book = {
    id: nextId++,
    title: title.trim(),
    author: author.trim()
  };

  books.push(book);
  res.status(201).json(book);
});

// PUT /books/:id — modifier un livre
router.put('/:id', (req, res) => {
  const book = books.find(item => item.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ message: 'Livre introuvable.' });
  }

  const { title, author } = req.body;

  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ message: 'Le champ title doit être une chaîne non vide.' });
    }
    book.title = title.trim();
  }

  if (author !== undefined) {
    if (typeof author !== 'string' || !author.trim()) {
      return res.status(400).json({ message: 'Le champ author doit être une chaîne non vide.' });
    }
    book.author = author.trim();
  }

  res.status(200).json(book);
});

// DELETE /books/:id — supprimer un livre
router.delete('/:id', (req, res) => {
  const index = books.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'Livre introuvable.' });
  }

  const deletedBook = books.splice(index, 1)[0];
  res.status(200).json({ message: 'Livre supprimé avec succès.', book: deletedBook });
});

module.exports = router;
