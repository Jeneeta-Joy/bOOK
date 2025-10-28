import React, { useEffect, useState } from 'react';
import { Container, Typography, CircularProgress, Box } from '@mui/material';
import { getBooks, addBook, updateBook, deleteBook } from './api/booksApi';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import EditBookModal from './components/EditBookModal';
import DeleteConfirmation from './components/DeleteConfirmation';

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [showDelete, setShowDelete] = useState(false);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await getBooks();
      setBooks(res.data || []);
    } catch (err) {
      console.error('Failed to load books', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleAdd = async (book) => {
    try {
      const res = await addBook(book);
      setBooks(prev => [res.data, ...prev]);
    } catch (err) {
      console.error('Failed to add book', err);
    }
  };

  const handleEditClick = (book) => { setEditing(book); setShowEdit(true); };
  const handleEditClose = () => { setEditing(null); setShowEdit(false); };

  const handleSaveEdit = async (id, payload) => {
    try {
      const res = await updateBook(id, payload);
      setBooks(prev => prev.map(b => (b.id === id ? res.data : b)));
      handleEditClose();
    } catch (err) {
      console.error('Failed to update book', err);
    }
  };

  const handleDeleteClick = (book) => { setToDelete(book); setShowDelete(true); };
  const handleDeleteClose = () => { setToDelete(null); setShowDelete(false); };

  const handleConfirmDelete = async (id) => {
    try {
      await deleteBook(id);
      setBooks(prev => prev.filter(b => b.id !== id));
      handleDeleteClose();
    } catch (err) {
      console.error('Failed to delete book', err);
    }
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Books</Typography>

      <AddBookForm onAdd={handleAdd} />

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}><CircularProgress /></Box>
      ) : (
        <BookList books={books} onEditClick={handleEditClick} onDeleteClick={handleDeleteClick} />
      )}

      <EditBookModal open={showEdit} book={editing} onClose={handleEditClose} onSave={handleSaveEdit} />
      <DeleteConfirmation open={showDelete} onClose={handleDeleteClose} onConfirm={handleConfirmDelete} book={toDelete} />
    </Container>
  );
}
