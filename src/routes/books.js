const express = require('express');
const router = express.Router();
const { getAllBooks, getBookById, createBook, updateBook, deleteBook } = require('../controllers/booksController');
const { verifyToken } = require('../middleware/auth');

router.get('/', getAllBooks);

router.get('/:id', getBookById);

router.post('/', verifyToken, createBook);

router.put('/:id', verifyToken, updateBook);

router.delete('/:id', verifyToken, deleteBook);

module.exports = router;