require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('../../models/Book');
const Author = require('../../models/Author');

const seedDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await Book.deleteMany({});
  await Author.deleteMany({});

  const authors = await Author.insertMany([
    { name: 'Isaac Asimov', nationality: 'Américaine', birthYear: 1920 },
    { name: 'Frank Herbert', nationality: 'Américaine', birthYear: 1920 },
    { name: 'Victor Hugo', nationality: 'Française', birthYear: 1802 },
    { name: 'George Orwell', nationality: 'Britannique', birthYear: 1903 },
    { name: 'Albert Camus', nationality: 'Française', birthYear: 1913 },
    { name: 'Robert C. Martin', nationality: 'Américaine', birthYear: 1952 },
    { name: 'Andrew Hunt', nationality: 'Américaine', birthYear: 1964 },
    { name: 'David Thomas', nationality: 'Britannique', birthYear: 1956 },
    { name: 'Yuval Noah Harari', nationality: 'Israélienne', birthYear: 1976 },
    { name: 'Platon', nationality: 'Grecque', birthYear: 500 }
  ]);

  const booksData = [
    { title: 'Fondation', category: 'Science-Fiction', publishedYear: 1951, copiesAvailable: 5, authors: [authors[0]._id] },
    { title: 'Les Robots', category: 'Science-Fiction', publishedYear: 1950, copiesAvailable: 3, authors: [authors[0]._id] },
    { title: 'Dune', category: 'Science-Fiction', publishedYear: 1965, copiesAvailable: 7, authors: [authors[1]._id] },
    { title: 'Les Misérables', category: 'Roman', publishedYear: 1862, copiesAvailable: 4, authors: [authors[2]._id] },
    { title: 'Notre-Dame de Paris', category: 'Roman', publishedYear: 1831, copiesAvailable: 2, authors: [authors[2]._id] },
    { title: '1984', category: 'Science-Fiction', publishedYear: 1949, copiesAvailable: 8, authors: [authors[3]._id] },
    { title: 'La Ferme des animaux', category: 'Roman', publishedYear: 1945, copiesAvailable: 6, authors: [authors[3]._id] },
    { title: 'L’Étranger', category: 'Roman', publishedYear: 1942, copiesAvailable: 5, authors: [authors[4]._id] },
    { title: 'Clean Code', category: 'Informatique', publishedYear: 2008, copiesAvailable: 9, authors: [authors[5]._id] },
    { title: 'The Pragmatic Programmer', category: 'Informatique', publishedYear: 1999, copiesAvailable: 4, authors: [authors[6]._id, authors[7]._id] },
    { title: 'Sapiens', category: 'Histoire', publishedYear: 2011, copiesAvailable: 10, authors: [authors[8]._id] },
    { title: 'La République', category: 'Philosophie', publishedYear: 500, copiesAvailable: 3, authors: [authors[9]._id] }
  ];

  const createdBooks = await Book.insertMany(booksData);

  for (const book of createdBooks) {
    await Author.updateMany(
      { _id: { $in: book.authors } },
      { $push: { books: book._id } }
    );
  }

  console.log('🌱 Base peuplée avec 10 auteurs et 12 livres !');
  process.exit(0);
};

seedDB();