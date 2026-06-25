const pool = require('../config/db');

const getAllBorrows = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT borrows.*, users.username, books.title 
       FROM borrows 
       LEFT JOIN users ON borrows.user_id = users.id 
       LEFT JOIN books ON borrows.book_id = books.id 
       ORDER BY borrows.borrow_date DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const borrowBook = async (req, res) => {
  try {
    const { book_id } = req.body;
    const user_id = req.user.id;

    const book = await pool.query('SELECT * FROM books WHERE id = $1', [book_id]);
    if (book.rows.length === 0) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.rows[0].quantity < 1) {
      return res.status(400).json({ message: 'No copies available' });
    }

    const activeBorrow = await pool.query(
      'SELECT * FROM borrows WHERE user_id = $1 AND book_id = $2 AND status = $3',
      [user_id, book_id, 'borrowed']
    );

    if (activeBorrow.rows.length > 0) {
      return res.status(400).json({ message: 'You already borrowed this book' });
    }

    const result = await pool.query(
      'INSERT INTO borrows (user_id, book_id, status) VALUES ($1, $2, $3) RETURNING *',
      [user_id, book_id, 'borrowed']
    );

    await pool.query(
      'UPDATE books SET quantity = quantity - 1 WHERE id = $1',
      [book_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const returnBook = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    const borrow = await pool.query(
      'SELECT * FROM borrows WHERE id = $1 AND user_id = $2',
      [id, user_id]
    );

    if (borrow.rows.length === 0) {
      return res.status(404).json({ message: 'Borrow record not found' });
    }

    if (borrow.rows[0].status === 'returned') {
      return res.status(400).json({ message: 'Book already returned' });
    }

    const result = await pool.query(
      'UPDATE borrows SET status = $1, return_date = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      ['returned', id]
    );

    await pool.query(
      'UPDATE books SET quantity = quantity + 1 WHERE id = $1',
      [borrow.rows[0].book_id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { getAllBorrows, borrowBook, returnBook };