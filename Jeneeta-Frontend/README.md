
# Frontend - React Book CRUD (Material-UI + Axios)

## Setup
1. Install dependencies
```bash
cd frontend
npm install
```

2. The frontend expects the backend API at `http://localhost:4000/api` by default.
If your backend is at a different URL, set REACT_APP_API_URL in a `.env` file in the frontend folder, e.g.:
```
REACT_APP_API_URL=http://localhost:4000/api
```

3. Start the app
```bash
npm start
```

This frontend contains components:
- AddBookForm
- BookList
- EditBookModal
- DeleteConfirmation
