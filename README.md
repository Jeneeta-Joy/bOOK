
# Book Inventory Project - Submission

This package includes both frontend and backend for the Book Inventory task.

Structure:
- frontend/    -> React app (Material-UI, Axios)
- backend/     -> Express + Mongoose API

## Requirements implemented
- MongoDB database named `book_inventory` (default connection string provided)
- Mongoose Book model with required fields
- API routes: POST /api/books, GET /api/books, PUT /api/books/:id, DELETE /api/books/:id
- Frontend components for AddBookForm, BookList, EditBookModal, DeleteConfirmation
- Axios used for API integration
- UI updates dynamically after each CRUD operation
- Material-UI used for styling

## Bonus (not fully implemented in UI)
- Backend supports filtering by genre and author via query params on GET /api/books
- You can extend the frontend to add search/filter, dark mode, toasts, and counts.

## How to run locally
1. Start MongoDB (or use Atlas) and set MONGO_URI in backend/.env if necessary.
2. Run backend and frontend separately as described in their READMEs.
3. The frontend expects API at REACT_APP_API_URL (default http://localhost:4000/api).
