const express = require('express');
const cors = require('cors');
const passport = require('passport');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/config/swagger');
require('./src/config/passport');
require('dotenv').config();

const authRoutes = require('./src/routes/auth');
const booksRoutes = require('./src/routes/books');
const borrowsRoutes = require('./src/routes/borrows');

const app = express();

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/auth', authRoutes);
app.use('/books', booksRoutes);
app.use('/borrows', borrowsRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Library Management API is running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger docs at http://localhost:${PORT}/api-docs`);
});

module.exports = app;