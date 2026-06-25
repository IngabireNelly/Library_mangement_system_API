const pool = require('../config/db');

const getAllBooks = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT books.*, users.username as added_by_user FROM books LEFT JOIN users ON books.added_by = users.id ORDER BY books.created_at DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT books.*, users.username as added_by_user FROM books LEFT JOIN users ON books.added_by = users.id WHERE books.id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const createBook = async (req, res) => {
  try {
    const { title, author, genre, quantity } = req.body;
    const added_by = req.user.id;

    const result = await pool.query(
      'INSERT INTO books (title, author, genre, quantity, added_by) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, author, genre, quantity, added_by]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, genre, quantity } = req.body;

    const existing = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const result = await pool.query(
      'UPDATE books SET title = $1, author = $2, genre = $3, quantity = $4 WHERE id = $5 RETURNING *',
      [title, author, genre, quantity, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const existing = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ message: 'Book not found' });
    }

    await pool.query('DELETE FROM books WHERE id = $1', [id]);
    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };