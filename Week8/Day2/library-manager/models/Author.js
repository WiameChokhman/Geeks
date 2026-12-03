const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom de l’auteur est requis'],
    trim: true
  },
  nationality: {
    type: String,
    required: [true, 'La nationalité est requise'],
    trim: true
  },
  birthYear: {
    type: Number,
    required: true,
    min: [500, 'Année invalide'],
    max: [new Date().getFullYear(), 'L’année ne peut pas être dans le futur']
  },
  books: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book'
  }]
}, { timestamps: true });

// Suppression en cascade : si un auteur est supprimé, on retire son ID de tous les livres
authorSchema.post('findOneAndDelete', async function (doc) {
  if (doc) {
    const Book = mongoose.model('Book');
    await Book.updateMany(
      { _id: { $in: doc.books } },
      { $pull: { authors: doc._id } }
    );
  }
});

module.exports = mongoose.model('Author', authorSchema);