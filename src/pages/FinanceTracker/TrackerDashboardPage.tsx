import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Typography,
  CircularProgress,
} from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import SavingsIcon from '@mui/icons-material/Savings';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import SummaryCard from '../../components/FinanceTracker/SummaryCard';
import { financeTrackerService } from '../../services/financeTrackerService';
import type { DashboardSummary } from '../../types/financeTracker';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const CHART_COLORS = ['#1976d2', '#2e7d32', '#ed6c02', '#9c27b0', '#0288d1', '#c62828', '#5c6bc0', '#00897b'];

function formatCurrency(n: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);
}

function formatMonth(ym: string): string {
  const [y, m] = ym.split('-');
  const date = new Date(parseInt(y, 10), parseInt(m, 10) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
}

export default function TrackerDashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [thisMonth, setThisMonth] = useState<{ incomeThisMonth: number; expenseThisMonth: number } | null>(null);
  const [savingsProgress, setSavingsProgress] = useState<{ current: number; target: number; percent: number } | null>(null);
  const [barData, setBarData] = useState<{ month: string; monthLabel: string; income: number; expense: number }[]>([]);
  const [pieData, setPieData] = useState<{ name: string; value: number }[]>([]);
  const [recent, setRecent] = useState<{ id: string; type: string; amount: number; date: string; categoryName: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const [s, month, savings, monthly, byCategory, rec] = await Promise.all([
          financeTrackerService.getDashboardSummary(),
          financeTrackerService.getThisMonthSummary(),
          financeTrackerService.getSavingsProgress(),
          financeTrackerService.getMonthlyExpenseChart(),
          financeTrackerService.getExpenseByCategory(),
          financeTrackerService.getRecentTransactions(10),
        ]);
        if (!cancelled) {
          setSummary(s);
          setThisMonth(month);
          setSavingsProgress(savings);
          setBarData(
            monthly.map((d) => ({
              month: d.month,
              monthLabel: formatMonth(d.month),
              income: d.income,
              expense: d.expense,
            }))
          );
          setPieData(byCategory);
          setRecent(rec);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const columns: GridColDef[] = [
    { field: 'date', headerName: 'Date', width: 110 },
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
    { field: 'categoryName', headerName: 'Category', flex: 1, minWidth: 140 },
    {
      field: 'amount',
      headerName: 'Amount',
      width: 130,
      type: 'number',
      renderCell: (params) => (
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
  ];

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={400}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Dashboard
      </Typography>
      <Typography color="text.secondary" variant="body2" sx={{ mb: 3 }}>
        Your personal finance at a glance
      </Typography>

      {/* Top Section – 4 Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="Current Balance"
            value={summary ? formatCurrency(summary.totalBalance) : '—'}
            subtitle="Available now"
            icon={<AccountBalanceIcon sx={{ fontSize: 28 }} />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="Total Income"
            value={thisMonth ? formatCurrency(thisMonth.incomeThisMonth) : '—'}
            subtitle="This month"
            icon={<TrendingUpIcon sx={{ fontSize: 28 }} />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="Total Expense"
            value={thisMonth ? formatCurrency(thisMonth.expenseThisMonth) : '—'}
            subtitle="This month"
            icon={<TrendingDownIcon sx={{ fontSize: 28 }} />}
            color="error"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="Savings Progress"
            value={savingsProgress ? `${savingsProgress.percent}%` : '—'}
            subtitle={
              savingsProgress
                ? `${formatCurrency(savingsProgress.current)} of ${formatCurrency(savingsProgress.target)}`
                : undefined
            }
            icon={<SavingsIcon sx={{ fontSize: 28 }} />}
            color="info"
            progress={savingsProgress?.percent}
          />
        </Grid>
      </Grid>

      {/* Middle Section – Bar chart + Pie chart */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={7}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: '0px 4px 20px rgba(0,0,0,0.08)',
              p: 2,
              height: '100%',
            }}
          >
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Income vs Expense
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Last 6 months
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" vertical={false} />
                <XAxis dataKey="monthLabel" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v) => `${(v / 1e6).toFixed(0)}M`} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(v: number) => [formatCurrency(v), '']}
                  labelFormatter={(_, payload) => payload?.[0]?.payload?.monthLabel && `Month: ${payload[0].payload.monthLabel}`}
                />
                <Legend />
                <Bar dataKey="income" fill="#2e7d32" name="Income" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="#d32f2f" name="Expense" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Grid>
        <Grid item xs={12} md={5}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: '0px 4px 20px rgba(0,0,0,0.08)',
              p: 2,
              height: '100%',
            }}
          >
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Expense by Category
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Where your money goes
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((_, index) => (
                    <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => [formatCurrency(v), 'Amount']} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Grid>
      </Grid>

      {/* Bottom Section – Recent Transactions DataGrid */}
      <Card
        sx={{
          borderRadius: 3,
          boxShadow: '0px 4px 20px rgba(0,0,0,0.08)',
          overflow: 'hidden',
        }}
      >
        <CardContent>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Recent Transactions
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Latest activity
          </Typography>
          <Box sx={{ height: 400, width: '100%' }}>
            <DataGrid
              rows={recent}
              columns={columns}
              pageSizeOptions={[5, 10]}
              initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
              disableRowSelectionOnClick
            />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
