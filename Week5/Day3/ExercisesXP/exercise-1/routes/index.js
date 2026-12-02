const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('<h1>Bienvenue sur la page d’accueil !</h1>');
});

router.get('/about', (req, res) => {
  res.send('<h1>À propos de nous</h1><p>Application réalisée avec Express.js et express.Router().</p>');
});

module.exports = router;
