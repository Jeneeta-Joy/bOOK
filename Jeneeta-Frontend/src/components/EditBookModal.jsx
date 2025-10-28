import React, { useState, useEffect } from 'react';
import { Modal, Box, Typography, TextField, Button } from '@mui/material';

const style = {
  position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
  width: 420, bgcolor: 'background.paper', boxShadow: 24, p: 3, borderRadius: 2
};

export default function EditBookModal({ open, book, onClose, onSave }) {
  const [form, setForm] = useState({ title: '', author: '', year: '' });

  useEffect(() => {
    if (book) setForm({ title: book.title || '', author: book.author || '', year: book.year ?? '' });
  }, [book]);

  const handleChange = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  const handleSave = async () => {
    const payload = { title: form.title.trim(), author: form.author.trim(), year: form.year ? Number(form.year) : null };
    await onSave(book.id, payload);
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h6" gutterBottom>Edit book</Typography>
        <TextField fullWidth label="Title" value={form.title} onChange={handleChange('title')} sx={{ mb: 2 }} />
        <TextField fullWidth label="Author" value={form.author} onChange={handleChange('author')} sx={{ mb: 2 }} />
        <TextField fullWidth label="Year" value={form.year} onChange={handleChange('year')} type="number" sx={{ mb: 2 }} />
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>Save</Button>
        </Box>
      </Box>
    </Modal>
  );
}
