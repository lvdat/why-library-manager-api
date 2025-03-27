# Library Management System API

A RESTful API for managing library resources, including books, users, borrowings, and categories.

## Features

- User authentication and authorization
- Book management
- Category management
- Borrowing management
- Fine calculation for overdue books
- Search functionality

## Tech Stack

- Node.js
- Express.js
- MongoDB
- JWT for authentication

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or bun

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   # or
   bun install
   ```
3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/library_management
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRES_IN=7d
   ```

## Running the Application

Development mode:

```bash
npm run dev
# or
bun dev
```

Production mode:

```bash
npm start
# or
bun start
```

## API Endpoints

### Authentication

- POST `/api/users/register` - Register a new user
- POST `/api/users/login` - Login user
- PATCH `/api/users/updateProfile` - Update user profile
- PATCH `/api/users/updatePassword` - Update user password

### Books

- GET `/api/books` - Get all books
- GET `/api/books/search` - Search books
- GET `/api/books/:id` - Get a specific book
- POST `/api/books` - Create a new book (Librarian/Admin only)
- PATCH `/api/books/:id` - Update a book (Librarian/Admin only)
- DELETE `/api/books/:id` - Delete a book (Librarian/Admin only)

### Categories

- GET `/api/categories` - Get all categories
- GET `/api/categories/:id` - Get a specific category
- POST `/api/categories` - Create a new category (Librarian/Admin only)
- PATCH `/api/categories/:id` - Update a category (Librarian/Admin only)
- DELETE `/api/categories/:id` - Delete a category (Librarian/Admin only)

### Borrowings

- GET `/api/borrowings` - Get all borrowings (Librarian/Admin only)
- GET `/api/borrowings/my-borrowings` - Get user's borrowings
- GET `/api/borrowings/overdue` - Get overdue borrowings (Librarian/Admin only)
- POST `/api/borrowings` - Create a borrowing request
- PATCH `/api/borrowings/:id/status` - Update borrowing status (Librarian/Admin only)

## User Roles

- **User**: Can browse books, create borrowing requests, and manage their profile
- **Librarian**: Can manage books, categories, and borrowing requests
- **Admin**: Has all permissions and can manage users

## Error Handling

The API uses consistent error handling with appropriate HTTP status codes and error messages in the following format:

```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information"
}
```

## Success Response Format

```json
{
  "success": true,
  "data": {
    // Response data
  }
}
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer your_token_here
```

## Filtering, Sorting, and Pagination

The API supports the following query parameters for book listings:

- `sort`: Sort by fields (e.g., `sort=title,-createdAt`)
- `page`: Page number for pagination
- `limit`: Number of items per page
- `fields`: Select specific fields (e.g., `fields=title,author,isbn`)

Example:

```
GET /api/books?sort=-createdAt&page=2&limit=10&fields=title,author
```
