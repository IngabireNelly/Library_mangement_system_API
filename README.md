# Library_mangement_system_API

A RESTful API for managing library books, users, and borrows with JWT authentication and OAuth2 social login.

---

##  Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **Authentication:** Passport.js, JWT, Google OAuth2
- **Documentation:** Swagger UI (OpenAPI 3.0)

---

##  Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org/) v18+
- [PostgreSQL](https://www.postgresql.org/) v14+
- A Google account with OAuth2 credentials

---

##  Setup & Installation

### 1. Clone or download the project

```bash
cd "library management system"
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the database

```bash
psql -U postgres -c "CREATE DATABASE library_db;"
```

### 4. Run the SQL schema

```bash
psql -U postgres -d library_db -f src/models/db.sql
```

### 5. Configure environment variables

Create a `.env` file in the root of the project:

```env
# Server
PORT=3000

# Database
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=library_db
DB_PORT=5432

# JWT
JWT_SECRET=your_super_secret_jwt_key

# Google OAuth2
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback

# Outlook OAuth2 (mocked)
OUTLOOK_CLIENT_ID=mock_outlook_client_id
OUTLOOK_CLIENT_SECRET=mock_outlook_client_secret
OUTLOOK_CALLBACK_URL=http://localhost:3000/auth/outlook/callback
```

### 6. Start the server

```bash
# Development (auto-restarts on changes)
npm run dev

# Production
npm start
```

---

##  API Documentation

Once the server is running, open Swagger UI at:

```
http://localhost:3000/api-docs
```

---

##  Authentication

### Register
```http
POST /auth/register
Content-Type: application/json

{
  "username": "nelly",
  "email": "nelly@example.com",
  "password": "password123"
}
```

### Login (username or email)
```http
POST /auth/login
Content-Type: application/json

{
  "login": "nelly",
  "password": "password123"
}
```

### Google OAuth2
Open in browser:
```
http://localhost:3000/auth/google
```

### Outlook OAuth2 (mocked)
```http
POST /auth/outlook/callback
Content-Type: application/json

{
  "email": "nelly@outlook.com",
  "username": "nelly"
}
```

---

##  Using Protected Endpoints

After login or OAuth2, you receive a JWT token. Use it in all protected requests:

```
Authorization: Bearer <your_token_here>
```

In Swagger UI, click the **Authorize** 🔒 button and paste your token.

---

##  API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /auth/register | No | Register new user |
| POST | /auth/login | No | Login with username or email |
| GET | /auth/google | No | Google OAuth2 login |
| GET | /auth/google/callback | No | Google OAuth2 callback |
| GET | /auth/outlook | No | Outlook OAuth2 info |
| POST | /auth/outlook/callback | No | Simulate Outlook login |

### Books
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /books | No | Get all books |
| GET | /books/:id | No | Get book by ID |
| POST | /books | Yes | Add a new book |
| PUT | /books/:id | Yes | Update a book |
| DELETE | /books/:id | Yes | Delete a book |

### Borrows
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /borrows | Yes | Get all borrows |
| POST | /borrows | Yes | Borrow a book |
| PUT | /borrows/:id/return | Yes | Return a book |

---

##  Project Structure

```
library management system/
├── src/
│   ├── config/
│   │   ├── db.js           # PostgreSQL connection
│   │   ├── passport.js     # Auth strategies
│   │   └── swagger.js      # Swagger config
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── booksController.js
│   │   └── borrowsController.js
│   ├── middleware/
│   │   └── auth.js         # JWT verification
│   ├── models/
│   │   └── db.sql          # Database schema
│   └── routes/
│       ├── auth.js
│       ├── books.js
│       └── borrows.js
├── app.js                  # Entry point
├── .env                    # Environment variables (not committed)
├── .gitignore
└── package.json
```

---

##  Database Schema

```sql
users    → id, username, email, password, provider, created_at
books    → id, title, author, genre, quantity, added_by (FK), created_at
borrows  → id, user_id (FK), book_id (FK), borrow_date, return_date, status
```

---

##  Security Notes

- Passwords are hashed using **bcryptjs** (salt rounds: 10)
- JWT tokens expire after **24 hours**
- Protected routes require a valid Bearer token
- `.env` and `google-credentials.json` are excluded from version control via `.gitignore`

---

##  Author

**Ingabire Nelly** — AUCA, Internship at Unguka Microfinance — June 2026
