const express = require('express');
const router = express.Router();
const authorController = require('../controllers/authorController');
const { validateAuthor } = require('../middleware/validate');

router.get('/', authorController.index);
router.get('/new', authorController.newForm);
router.post('/', validateAuthor, authorController.create);
router.delete('/:id', authorController.delete);

module.exports = router;