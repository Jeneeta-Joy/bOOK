import React, { useState } from 'react';
import { TextField, Button, Box, Paper, Typography } from '@mui/material';

export default function AddBookForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');

  const reset = () => { setTitle(''); setAuthor(''); setYear(''); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newBook = { title: title.trim(), author: author.trim(), year: year ? Number(year) : null };
    await onAdd(newBook);
    reset();
  };

  return (
    <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom>Add a new book</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <TextField label="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
        <TextField label="Year" value={year} onChange={(e) => setYear(e.target.value)} type="number" sx={{ width: 120 }} />
        <Button type="submit" variant="contained">Add</Button>
      </Box>
    </Paper>
  );
}
