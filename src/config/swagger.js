const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Library Management API',
      version: '1.0.0',
      description: 'API for managing library books, users and borrows with authentication',
    },
    servers: [{ url: 'http://localhost:3000' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            username: { type: 'string', example: 'nelly' },
            email: { type: 'string', example: 'nelly@example.com' },
            password: { type: 'string', example: 'password123' },
          },
        },
        Login: {
          type: 'object',
          properties: {
            login: { type: 'string', example: 'nelly or nelly@example.com' },
            password: { type: 'string', example: 'password123' },
          },
        },
        Book: {
          type: 'object',
          properties: {
            title: { type: 'string', example: 'The Great Gatsby' },
            author: { type: 'string', example: 'F. Scott Fitzgerald' },
            genre: { type: 'string', example: 'Fiction' },
            quantity: { type: 'integer', example: 5 },
          },
        },
        Borrow: {
          type: 'object',
          properties: {
            book_id: { type: 'integer', example: 1 },
          },
        },
      },
    },
    paths: {
      '/auth/register': {
        post: {
          tags: ['Auth'],
          summary: 'Register a new user',
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/User' } },
            },
          },
          responses: {
            201: { description: 'User registered successfully' },
            400: { description: 'Email already exists' },
          },
        },
      },
      '/auth/login': {
        post: {
          tags: ['Auth'],
          summary: 'Login with username or email',
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/Login' } },
            },
          },
          responses: {
            200: { description: 'Login successful, returns JWT token' },
            401: { description: 'Invalid credentials' },
          },
        },
      },
      '/auth/google': {
        get: {
          tags: ['Auth'],
          summary: 'Login with Google OAuth2',
          responses: {
            302: { description: 'Redirects to Google login page' },
          },
        },
      },
      '/auth/outlook': {
        get: {
          tags: ['Auth'],
          summary: 'Outlook OAuth2 (mocked)',
          responses: {
            200: { description: 'Returns mock instructions' },
          },
        },
      },
      '/auth/outlook/callback': {
        post: {
          tags: ['Auth'],
          summary: 'Simulate Outlook login',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    email: { type: 'string', example: 'nelly@outlook.com' },
                    username: { type: 'string', example: 'nelly' },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: 'Login successful' },
            201: { description: 'User created and logged in' },
          },
        },
      },
      '/books': {
        get: {
          tags: ['Books'],
          summary: 'Get all books',
          responses: { 200: { description: 'List of all books' } },
        },
        post: {
          tags: ['Books'],
          summary: 'Add a new book',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/Book' } },
            },
          },
          responses: {
            201: { description: 'Book created successfully' },
            401: { description: 'Unauthorized' },
          },
        },
      },
      '/books/{id}': {
        get: {
          tags: ['Books'],
          summary: 'Get a book by ID',
          parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Book found' },
            404: { description: 'Book not found' },
          },
        },
        put: {
          tags: ['Books'],
          summary: 'Update a book',
          security: [{ bearerAuth: [] }],
          parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/Book' } },
            },
          },
          responses: {
            200: { description: 'Book updated successfully' },
            404: { description: 'Book not found' },
          },
        },
        delete: {
          tags: ['Books'],
          summary: 'Delete a book',
          security: [{ bearerAuth: [] }],
          parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Book deleted successfully' },
            404: { description: 'Book not found' },
          },
        },
      },
      '/borrows': {
        get: {
          tags: ['Borrows'],
          summary: 'Get all borrows',
          security: [{ bearerAuth: [] }],
          responses: {
            200: { description: 'List of all borrows' },
            401: { description: 'Unauthorized' },
          },
        },
        post: {
          tags: ['Borrows'],
          summary: 'Borrow a book',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/Borrow' } },
            },
          },
          responses: {
            201: { description: 'Book borrowed successfully' },
            400: { description: 'No copies available or already borrowed' },
            401: { description: 'Unauthorized' },
          },
        },
      },
      '/borrows/{id}/return': {
        put: {
          tags: ['Borrows'],
          summary: 'Return a borrowed book',
          security: [{ bearerAuth: [] }],
          parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Book returned successfully' },
            400: { description: 'Book already returned' },
            404: { description: 'Borrow record not found' },
          },
        },
      },
    },
  },
  apis: [],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
