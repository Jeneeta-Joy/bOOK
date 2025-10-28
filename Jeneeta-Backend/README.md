
# Backend - Book Inventory (Express + MongoDB)

## Quick start

1. Install dependencies
```bash
cd backend
npm install
```

2. Create a `.env` file (you can copy from `.env.example`) and set `MONGO_URI` if needed.

3. Start MongoDB locally or use MongoDB Atlas. Default connection (if you don't set MONGO_URI) is `mongodb://localhost:27017/book_inventory` and the database name will be `book_inventory`.

4. Run the server
```bash
npm run dev   # requires nodemon (installed as devDependency)
# or
npm start
```

API routes:
- POST /api/books -> create a book
- GET /api/books -> list books (supports optional query `?genre=` and `?author=`)
- PUT /api/books/:id -> update book
- DELETE /api/books/:id -> delete book
