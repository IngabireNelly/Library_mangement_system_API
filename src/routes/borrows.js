const express = require('express');
const router = express.Router();
const { getAllBorrows, borrowBook, returnBook } = require('../controllers/borrowsController');
const { verifyToken } = require('../middleware/auth');

router.get('/', verifyToken, getAllBorrows);

router.post('/', verifyToken, borrowBook);

router.put('/:id/return', verifyToken, returnBook);

module.exports = router;
