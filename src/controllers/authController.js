const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
require('dotenv').config();

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
};

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await pool.query(
      'SELECT * FROM users WHERE email = $1', [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await pool.query(
      'INSERT INTO users (username, email, password, provider) VALUES ($1, $2, $3, $4) RETURNING id, username, email, created_at',
      [username, email, hashedPassword, 'local']
    );

    const token = generateToken(newUser.rows[0]);
    res.status(201).json({ user: newUser.rows[0], token });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { login, password } = req.body;

    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1 OR username = $1', [login]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user);
    res.json({ user: { id: user.id, username: user.username, email: user.email }, token });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const googleCallback = (req, res) => {
  const token = generateToken(req.user);
  res.json({ user: req.user, token });
};

const outlookMock = async (req, res) => {
  try {
    const { email, username } = req.body;

    let result = await pool.query(
      'SELECT * FROM users WHERE email = $1', [email]
    );

    if (result.rows.length > 0) {
      const token = generateToken(result.rows[0]);
      return res.json({ user: result.rows[0], token });
    }

    const newUser = await pool.query(
      'INSERT INTO users (username, email, provider) VALUES ($1, $2, $3) RETURNING id, username, email, created_at',
      [username, email, 'outlook']
    );

    const token = generateToken(newUser.rows[0]);
    res.status(201).json({ user: newUser.rows[0], token });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { register, login, googleCallback, outlookMock };