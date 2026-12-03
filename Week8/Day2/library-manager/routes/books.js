const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const { validateBook } = require('../middleware/validate');

router.get('/', bookController.index);
router.get('/new', bookController.newForm);
router.post('/', validateBook, bookController.create);
router.get('/:id', bookController.show);
router.get('/:id/edit', bookController.editForm);
router.put('/:id', validateBook, bookController.update);
router.delete('/:id', bookController.delete);

module.exports = router;