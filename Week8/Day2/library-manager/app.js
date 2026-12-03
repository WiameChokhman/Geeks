require('dotenv').config();
const express = require('express');
const methodOverride = require('method-override');
const session = require('express-session');
const flash = require('connect-flash');
const connectDB = require('./db/connect');

const app = express();
connectDB();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));
app.use(flash());

// Variables globales pour les vues
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success');
  res.locals.error_msg = req.flash('error');
  res.locals.currentPath = req.path;
  next();
});

app.use('/', require('./routes/dashboard'));
app.use('/books', require('./routes/books'));
app.use('/authors', require('./routes/authors'));

// Gestion 404
app.use((req, res) => {
  res.status(404).send('<h1>404 - Page introuvable</h1><a href="/">Retour à l’accueil</a>');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`));