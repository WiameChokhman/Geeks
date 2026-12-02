const express = require('express');
const booksRouter = require('./routes/books');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/books', booksRouter);

app.listen(PORT, () => {
  console.log(`API Books démarrée : http://localhost:${PORT}/books`);
});
