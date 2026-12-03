exports.validateBook = (req, res, next) => {
  const { title, category, publishedYear, copiesAvailable, authors } = req.body;
  const errors = [];

  if (!title || title.trim().length < 2) {
    errors.push('Le titre doit contenir au moins 2 caractères.');
  }
  if (!category) {
    errors.push('Veuillez sélectionner une catégorie.');
  }
  if (!publishedYear || isNaN(publishedYear) || publishedYear < 500 || publishedYear > new Date().getFullYear()) {
    errors.push('L’année de publication est invalide.');
  }
  if (copiesAvailable === undefined || isNaN(copiesAvailable) || copiesAvailable < 0) {
    errors.push('Le nombre d’exemplaires doit être supérieur ou égal à 0.');
  }
  if (!authors || (Array.isArray(authors) && authors.length === 0)) {
    errors.push('Veuillez sélectionner au moins un auteur.');
  }

  if (errors.length > 0) {
    req.flash('error', errors.join(' | '));
    return res.redirect('back');
  }
  next();
};

exports.validateAuthor = (req, res, next) => {
  const { name, nationality, birthYear } = req.body;
  if (!name || !nationality || !birthYear) {
    req.flash('error', 'Tous les champs de l’auteur sont obligatoires.');
    return res.redirect('back');
  }
  next();
};