const Author = require('../models/Author');

exports.index = async (req, res) => {
  try {
    const authors = await Author.find().populate('books', 'title').sort({ name: 1 });
    res.render('authors/index', { authors });
  } catch (err) {
    req.flash('error', 'Erreur lors du chargement des auteurs.');
    res.redirect('/');
  }
};

exports.newForm = (req, res) => {
  res.render('authors/new');
};

exports.create = async (req, res) => {
  try {
    await Author.create(req.body);
    req.flash('success', 'Auteur ajouté avec succès.');
    res.redirect('/authors');
  } catch (err) {
    req.flash('error', err.message);
    res.redirect('/authors/new');
  }
};

exports.delete = async (req, res) => {
  try {
    await Author.findOneAndDelete({ _id: req.params.id });
    req.flash('success', 'Auteur supprimé.');
    res.redirect('/authors');
  } catch (err) {
    req.flash('error', 'Erreur lors de la suppression de l’auteur.');
    res.redirect('/authors');
  }
};