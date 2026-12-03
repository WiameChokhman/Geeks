const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Le titre du livre est requis'],
    trim: true
  },
  category: {
    type: String,
    enum: ['Science-Fiction', 'Roman', 'Informatique', 'Histoire', 'Philosophie'],
    required: [true, 'La catégorie est requise']
  },
  publishedYear: {
    type: Number,
    required: [true, 'L’année de publication est requise'],
    min: 500,
    max: new Date().getFullYear()
  },
  copiesAvailable: {
    type: Number,
    required: true,
    min: [0, 'Le stock ne peut pas être négatif'],
    default: 1
  },
  authors: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Author',
    required: true
  }]
}, { timestamps: true });

// Suppression en cascade : si un livre est supprimé, on retire son ID des auteurs associés
bookSchema.post('findOneAndDelete', async function (doc) {
  if (doc) {
    const Author = mongoose.model('Author');
    await Author.updateMany(
      { _id: { $in: doc.authors } },
      { $pull: { books: doc._id } }
    );
  }
});

module.exports = mongoose.model('Book', bookSchema);