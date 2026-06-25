const express = require('express');
const router = express.Router();
const passport = require('passport');
const { register, login, googleCallback, outlookMock } = require('../controllers/authController');

router.post('/register', register);

router.post('/login', login);

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/auth/login', session: false }),
  googleCallback
);

router.get('/outlook', (req, res) => {
  res.json({ message: 'Outlook OAuth2 is mocked. Use POST /auth/outlook/callback to simulate login' });
});

router.post('/outlook/callback', outlookMock);

module.exports = router;
