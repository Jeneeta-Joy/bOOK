import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';

export default function DeleteConfirmation({ open, onClose, onConfirm, book }) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Delete book</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete "{book?.title}"? This action cannot be undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" color="error" onClick={() => onConfirm(book.id)}>Delete</Button>
      </DialogActions>
    </Dialog>
  );
}
