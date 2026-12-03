const Book = require('../models/Book');
const Author = require('../models/Author');

exports.getDashboard = async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    const totalAuthors = await Author.countDocuments();

    // Agrégation 1 : Livres et exemplaires par catégorie
    const categoryStats = await Book.aggregate([
      {
        $group: {
          _id: '$category',
          bookCount: { $sum: 1 },
          totalCopies: { $sum: '$copiesAvailable' }
        }
      },
      { $sort: { bookCount: -1 } }
    ]);

    // Agrégation 2 : Top 5 auteurs les plus prolifiques
    const topAuthors = await Author.aggregate([
      {
        $project: {
          name: 1,
          bookCount: { $size: '$books' }
        }
      },
      { $sort: { bookCount: -1 } },
      { $limit: 5 }
    ]);

    const totalCopies = categoryStats.reduce((acc, item) => acc + item.totalCopies, 0);

    res.render('dashboard', {
      totalBooks,
      totalAuthors,
      totalCopies,
      categoryStats,
      topAuthors
    });
  } catch (err) {
    req.flash('error', 'Impossible de charger les statistiques.');
    res.render('dashboard', { totalBooks: 0, totalAuthors: 0, totalCopies: 0, categoryStats: [], topAuthors: [] });
  }
};