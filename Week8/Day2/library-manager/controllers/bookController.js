const Book = require('../models/Book');
const Author = require('../models/Author');

// LISTE + PAGINATION (6 par page) + RECHERCHE
exports.index = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = 6;
    const skip = (page - 1) * limit;
    const search = req.query.search ? req.query.search.trim() : '';

    const query = search ? { title: { $regex: search, $options: 'i' } } : {};

    const totalBooks = await Book.countDocuments(query);
    const totalPages = Math.ceil(totalBooks / limit);

    const books = await Book.find(query)
      .populate('authors', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.render('books/index', {
      books,
      currentPage: page,
      totalPages,
      search
    });
  } catch (err) {
    req.flash('error', 'Erreur lors du chargement des livres.');
    res.redirect('/');
  }
};

// FORMULAIRE CRÉATION
exports.newForm = async (req, res) => {
  const authors = await Author.find().sort({ name: 1 });
  res.render('books/new', { authors });
};

// CRÉATION (POST)
exports.create = async (req, res) => {
  try {
    const { title, category, publishedYear, copiesAvailable, authors } = req.body;
    const authorIds = Array.isArray(authors) ? authors : [authors];

    const book = await Book.create({
      title,
      category,
      publishedYear,
      copiesAvailable,
      authors: authorIds
    });

    await Author.updateMany(
      { _id: { $in: authorIds } },
      { $push: { books: book._id } }
    );

    req.flash('success', `Le livre "${book.title}" a été ajouté avec succès.`);
    res.redirect('/books');
  } catch (err) {
    req.flash('error', err.message);
    res.redirect('/books/new');
  }
};

// DÉTAILS D'UN LIVRE
exports.show = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('authors');
    if (!book) {
      req.flash('error', 'Livre introuvable.');
      return res.redirect('/books');
    }
    res.render('books/show', { book });
  } catch (err) {
    req.flash('error', 'Identifiant invalide.');
    res.redirect('/books');
  }
};

// FORMULAIRE MODIFICATION
exports.editForm = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    const authors = await Author.find().sort({ name: 1 });
    if (!book) {
      req.flash('error', 'Livre introuvable.');
      return res.redirect('/books');
    }
    res.render('books/edit', { book, authors });
  } catch (err) {
    req.flash('error', 'Erreur lors de la récupération du livre.');
    res.redirect('/books');
  }
};

// MISE À JOUR (PUT) avec synchronisation Many-to-Many
exports.update = async (req, res) => {
  try {
    const { title, category, publishedYear, copiesAvailable, authors } = req.body;
    const newAuthorIds = Array.isArray(authors) ? authors : [authors];

    const oldBook = await Book.findById(req.params.id);
    if (!oldBook) {
      req.flash('error', 'Livre introuvable.');
      return res.redirect('/books');
    }

    // 1. Retirer le livre des anciens auteurs
    await Author.updateMany(
      { _id: { $in: oldBook.authors } },
      { $pull: { books: oldBook._id } }
    );

    // 2. Mettre à jour le livre
    oldBook.title = title;
    oldBook.category = category;
    oldBook.publishedYear = publishedYear;
    oldBook.copiesAvailable = copiesAvailable;
    oldBook.authors = newAuthorIds;
    await oldBook.save();

    // 3. Ajouter le livre aux nouveaux auteurs
    await Author.updateMany(
      { _id: { $in: newAuthorIds } },
      { $push: { books: oldBook._id } }
    );

    req.flash('success', 'Livre mis à jour avec succès.');
    res.redirect(`/books/${oldBook._id}`);
  } catch (err) {
    req.flash('error', err.message);
    res.redirect(`/books/${req.params.id}/edit`);
  }
};

// SUPPRESSION (DELETE)
exports.delete = async (req, res) => {
  try {
    await Book.findOneAndDelete({ _id: req.params.id });
    req.flash('success', 'Livre supprimé avec succès.');
    res.redirect('/books');
  } catch (err) {
    req.flash('error', 'Erreur lors de la suppression.');
    res.redirect('/books');
  }
};