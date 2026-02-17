import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  IconButton,
  MenuItem,
  TextField,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Stack,
} from '@mui/material';
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import dayjs, { type Dayjs } from 'dayjs';
import { financeTrackerService } from '../../services/financeTrackerService';
import type { Transaction, Category } from '../../types/financeTracker';

function formatCurrency(n: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);
}

type TransactionWithCategory = Transaction & { categoryName: string };

const initialForm = {
  type: 'expense' as 'income' | 'expense',
  amount: '',
  categoryId: '',
  date: dayjs(),
  notes: '',
};

const initialErrors = {
  amount: '',
  categoryId: '',
};

export default function TransactionsPage() {
  const [rows, setRows] = useState<TransactionWithCategory[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState(initialErrors);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<TransactionWithCategory | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [txList, catList] = await Promise.all([
        financeTrackerService.getTransactions(),
        financeTrackerService.getCategories(),
      ]);
      setRows(txList);
      setCategories(catList);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const incomeCategories = categories.filter((c) => c.type === 'income');
  const expenseCategories = categories.filter((c) => c.type === 'expense');
  const formCategories = form.type === 'income' ? incomeCategories : expenseCategories;

  const validate = (): boolean => {
    const next = { ...initialErrors };
    const num = parseFloat(form.amount);
    if (!form.amount.trim()) next.amount = 'Amount is required';
    else if (Number.isNaN(num) || num <= 0) next.amount = 'Amount must be greater than 0';
    if (!form.categoryId) next.categoryId = 'Category is required';
    setErrors(next);
    return !next.amount && !next.categoryId;
  };

  const openAdd = () => {
    setEditingId(null);
    setForm({
      ...initialForm,
      date: dayjs(),
    });
    setErrors(initialErrors);
    setFormOpen(true);
  };

  const openEdit = (row: TransactionWithCategory) => {
    setEditingId(row.id);
    setForm({
      type: row.type as 'income' | 'expense',
      amount: String(row.amount),
      categoryId: row.categoryId,
      date: dayjs(row.date),
      notes: row.notes || '',
    });
    setErrors(initialErrors);
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingId(null);
    setForm(initialForm);
    setErrors(initialErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const num = parseFloat(form.amount);
    setSubmitLoading(true);
    try {
      const payload = {
        type: form.type,
        amount: num,
        categoryId: form.categoryId,
        date: form.date.format('YYYY-MM-DD'),
        notes: form.notes.trim(),
      };
      if (editingId) {
        await financeTrackerService.updateTransaction(editingId, payload);
      } else {
        await financeTrackerService.addTransaction(payload);
      }
      handleCloseForm();
      loadData();
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteDialog) return;
    setDeleteLoading(true);
    try {
      await financeTrackerService.deleteTransaction(deleteDialog.id);
      setDeleteDialog(null);
      loadData();
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns: GridColDef[] = [
    {
      field: 'date',
      headerName: 'Date',
      width: 120,
    },
    {
      field: 'categoryName',
      headerName: 'Category',
      flex: 1,
      minWidth: 140,
    },
    {
      field: 'amount',
      headerName: 'Amount',
      width: 140,
      renderCell: (params: GridRenderCellParams<TransactionWithCategory>) => (
        <Typography
          variant="body2"
          color={params.row.type === 'income' ? 'success.main' : 'error.main'}
          fontWeight={600}
        >
          {params.row.type === 'income' ? '+' : '-'}
          {formatCurrency(params.row.amount)}
        </Typography>
      ),
    },
    {
      field: 'type',
      headerName: 'Type',
      width: 120,
      renderCell: (params: GridRenderCellParams) => (
        <Chip
          size="small"
          label={params.value === 'income' ? 'Income' : 'Expense'}
          color={params.value === 'income' ? 'success' : 'error'}
          sx={{ fontWeight: 600 }}
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      renderCell: (params: GridRenderCellParams<TransactionWithCategory>) => (
        <Stack direction="row" spacing={0.5}>
          <IconButton
            size="small"
            color="primary"
            onClick={() => openEdit(params.row)}
            aria-label="Edit"
          >
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => setDeleteDialog(params.row)}
            aria-label="Delete"
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Stack>
      ),
    },
  ];

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Transactions
      </Typography>
      <Typography color="text.secondary" variant="body2" sx={{ mb: 3 }}>
        Add and manage income and expenses
      </Typography>

      <Card
        sx={{
          borderRadius: 3,
          boxShadow: '0px 4px 20px rgba(0,0,0,0.08)',
          overflow: 'hidden',
        }}
      >
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 3 }}>
            <Typography variant="h6" fontWeight={600}>
              All Transactions
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={openAdd}
              sx={{ textTransform: 'none', borderRadius: 2 }}
            >
              Add Transaction
            </Button>
          </Box>
          <Box sx={{ height: 440, width: '100%' }}>
            <DataGrid
              rows={rows}
              columns={columns}
              loading={loading}
              pageSizeOptions={[5, 10, 25]}
              initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
              disableRowSelectionOnClick
              sx={{
                '& .MuiDataGrid-cell': { py: 1.5 },
                '& .MuiDataGrid-columnHeaders': { borderRadius: 0 },
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Add / Edit Dialog */}
      <Dialog
        open={formOpen}
        onClose={handleCloseForm}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <form onSubmit={handleSubmit}>
          <DialogTitle>{editingId ? 'Edit Transaction' : 'Add Transaction'}</DialogTitle>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <Box>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                  Type
                </Typography>
                <ToggleButtonGroup
                  value={form.type}
                  exclusive
                  onChange={(_, v) => v != null && setForm((f) => ({ ...f, type: v, categoryId: '' }))}
                  fullWidth
                  size="medium"
                >
                  <ToggleButton value="income" sx={{ textTransform: 'none', py: 1.25 }}>
                    Income
                  </ToggleButton>
                  <ToggleButton value="expense" sx={{ textTransform: 'none', py: 1.25 }}>
                    Expense
                  </ToggleButton>
                </ToggleButtonGroup>
              </Box>

              <TextField
                select
                label="Category"
                value={form.categoryId}
                onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
                fullWidth
                required
                error={!!errors.categoryId}
                helperText={errors.categoryId}
              >
                <MenuItem value="">Select category</MenuItem>
                {formCategories.map((c) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.name}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                label="Amount"
                type="number"
                value={form.amount}
                onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                fullWidth
                required
                error={!!errors.amount}
                helperText={errors.amount}
                inputProps={{ min: 0, step: 1 }}
              />

              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="Date"
                  value={form.date}
                  onChange={(d: Dayjs | null) => d && setForm((f) => ({ ...f, date: d }))}
                  slotProps={{ textField: { fullWidth: true } }}
                />
              </LocalizationProvider>

              <TextField
                label="Notes"
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                fullWidth
                multiline
                rows={3}
                placeholder="Optional notes"
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2, pt: 1 }}>
            <Button onClick={handleCloseForm} sx={{ textTransform: 'none' }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" disabled={submitLoading} sx={{ textTransform: 'none' }}>
              {submitLoading ? 'Saving…' : editingId ? 'Update' : 'Save'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete confirmation */}
      <Dialog
        open={!!deleteDialog}
        onClose={() => setDeleteDialog(null)}
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle>Delete Transaction</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this transaction?
            {deleteDialog && (
              <Box component="span" display="block" sx={{ mt: 1 }}>
                {deleteDialog.categoryName} · {deleteDialog.type === 'income' ? '+' : '-'}
                {formatCurrency(deleteDialog.amount)}
                {deleteDialog.notes && ` · ${deleteDialog.notes}`}
              </Box>
            )}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDeleteDialog(null)} sx={{ textTransform: 'none' }}>
            Cancel
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={handleDeleteConfirm}
            disabled={deleteLoading}
            sx={{ textTransform: 'none' }}
          >
            {deleteLoading ? 'Deleting…' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
