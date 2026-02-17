import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { financeTrackerService } from '../../services/financeTrackerService';
import type { Category } from '../../types/financeTracker';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [name, setName] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [submitLoading, setSubmitLoading] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<Category | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const data = await financeTrackerService.getCategories();
      setCategories(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setName('');
    setType('expense');
    setFormOpen(true);
    setError('');
  };

  const openEdit = (c: Category) => {
    setEditing(c);
    setName(c.name);
    setType(c.type);
    setFormOpen(true);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitLoading(true);
    setError('');
    try {
      if (editing) {
        await financeTrackerService.updateCategory(editing.id, { name: name.trim(), type });
      } else {
        await financeTrackerService.createCategory({ name: name.trim(), type });
      }
      setFormOpen(false);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteDialog) return;
    setDeleteLoading(true);
    setError('');
    try {
      await financeTrackerService.deleteCategory(deleteDialog.id);
      setDeleteDialog(null);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete');
    } finally {
      setDeleteLoading(false);
    }
  };

  const incomeCategories = categories.filter((c) => c.type === 'income');
  const expenseCategories = categories.filter((c) => c.type === 'expense');

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Categories
      </Typography>
      <Typography color="text.secondary" variant="body2" sx={{ mb: 3 }}>
        Manage income and expense categories
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight={600}>
                  Income Categories
                </Typography>
                <Button startIcon={<AddIcon />} size="small" onClick={() => { setType('income'); openCreate(); }}>
                  Add
                </Button>
              </Box>
              {loading ? (
                <Typography color="text.secondary">Loading…</Typography>
              ) : (
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {incomeCategories.map((c) => (
                    <Chip
                      key={c.id}
                      label={c.name}
                      color="success"
                      variant="outlined"
                      onDelete={() => setDeleteDialog(c)}
                      deleteIcon={<DeleteIcon />}
                      onClick={() => openEdit(c)}
                    />
                  ))}
                  {incomeCategories.length === 0 && (
                    <Typography color="text.secondary" variant="body2">No income categories</Typography>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight={600}>
                  Expense Categories
                </Typography>
                <Button startIcon={<AddIcon />} size="small" onClick={() => { setType('expense'); openCreate(); }}>
                  Add
                </Button>
              </Box>
              {loading ? (
                <Typography color="text.secondary">Loading…</Typography>
              ) : (
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {expenseCategories.map((c) => (
                    <Chip
                      key={c.id}
                      label={c.name}
                      color="error"
                      variant="outlined"
                      onDelete={() => setDeleteDialog(c)}
                      deleteIcon={<DeleteIcon />}
                      onClick={() => openEdit(c)}
                    />
                  ))}
                  {expenseCategories.length === 0 && (
                    <Typography color="text.secondary" variant="body2">No expense categories</Typography>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <form onSubmit={handleSubmit}>
          <DialogTitle>{editing ? 'Edit Category' : 'Create Category'}</DialogTitle>
          <DialogContent>
            {error && <Typography color="error" variant="body2" sx={{ mb: 2 }}>{error}</Typography>}
            <TextField
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
              required
              sx={{ mb: 2 }}
            />
            <TextField
              select
              label="Type"
              value={type}
              onChange={(e) => setType(e.target.value as 'income' | 'expense')}
              fullWidth
              disabled={!!editing}
            >
              <MenuItem value="income">Income</MenuItem>
              <MenuItem value="expense">Expense</MenuItem>
            </TextField>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={submitLoading}>
              {submitLoading ? 'Saving…' : 'Save'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Dialog open={!!deleteDialog} onClose={() => setDeleteDialog(null)} PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle>Delete Category</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete &quot;{deleteDialog?.name}&quot;? This may affect existing transactions.
          </DialogContentText>
          {error && <Typography color="error" variant="body2" sx={{ mt: 1 }}>{error}</Typography>}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setDeleteDialog(null); setError(''); }}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleDelete} disabled={deleteLoading}>
            {deleteLoading ? 'Deleting…' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
