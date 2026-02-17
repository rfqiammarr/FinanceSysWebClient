import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  LinearProgress,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SavingsIcon from '@mui/icons-material/Savings';
import { financeTrackerService } from '../../services/financeTrackerService';
import type { SavingsGoal } from '../../types/financeTracker';

function formatCurrency(n: number): string {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);
}

export default function SavingsPage() {
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await financeTrackerService.getSavingsGoals();
      setGoals(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseFloat(targetAmount);
    const current = parseFloat(currentAmount);
    if (!name.trim() || Number.isNaN(target) || target <= 0 || Number.isNaN(current) || current < 0) return;
    setSubmitLoading(true);
    try {
      await financeTrackerService.createSavingsGoal({
        name: name.trim(),
        targetAmount: target,
        currentAmount: current,
        deadline: deadline || undefined,
      });
      setFormOpen(false);
      setName('');
      setTargetAmount('');
      setCurrentAmount('');
      setDeadline('');
      load();
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Savings Goals
      </Typography>
      <Typography color="text.secondary" variant="body2" sx={{ mb: 3 }}>
        Track your savings targets and progress
      </Typography>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={() => setFormOpen(true)}
        sx={{ mb: 3 }}
      >
        Create Savings Goal
      </Button>

      <Grid container spacing={3}>
        {loading ? (
          <Grid item xs={12}>
            <Typography color="text.secondary">Loading…</Typography>
          </Grid>
        ) : (
          goals.map((g) => {
            const pct = g.targetAmount > 0 ? Math.min(100, (g.currentAmount / g.targetAmount) * 100) : 0;
            return (
              <Grid item xs={12} sm={6} md={4} key={g.id}>
                <Card sx={{ borderRadius: 3, height: '100%' }}>
                  <CardContent>
                    <Box display="flex" alignItems="center" gap={1} mb={2}>
                      <SavingsIcon color="primary" />
                      <Typography variant="h6" fontWeight={600}>
                        {g.name}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {formatCurrency(g.currentAmount)} of {formatCurrency(g.targetAmount)}
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={pct}
                      sx={{ mt: 1, mb: 1, height: 8, borderRadius: 4 }}
                      color="primary"
                    />
                    <Typography variant="caption" color="text.secondary">
                      {pct.toFixed(0)}% complete
                      {g.deadline && ` · Due ${g.deadline}`}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            );
          })
        )}
      </Grid>

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <form onSubmit={handleSubmit}>
          <DialogTitle>Create Savings Goal</DialogTitle>
          <DialogContent>
            <TextField
              label="Goal Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
              required
              sx={{ mt: 1, mb: 2 }}
            />
            <TextField
              label="Target Amount (IDR)"
              type="number"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              fullWidth
              required
              inputProps={{ min: 0 }}
              sx={{ mb: 2 }}
            />
            <TextField
              label="Current Amount (IDR)"
              type="number"
              value={currentAmount}
              onChange={(e) => setCurrentAmount(e.target.value)}
              fullWidth
              required
              inputProps={{ min: 0 }}
              sx={{ mb: 2 }}
            />
            <TextField
              label="Deadline (optional)"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={submitLoading}>
              {submitLoading ? 'Saving…' : 'Create'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
