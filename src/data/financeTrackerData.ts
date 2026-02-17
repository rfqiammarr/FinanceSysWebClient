import type { Transaction, Category, SavingsGoal } from '../types/financeTracker';

export const mockCategories: Category[] = [
  { id: 'cat-1', name: 'Salary', type: 'income' },
  { id: 'cat-2', name: 'Freelance', type: 'income' },
  { id: 'cat-3', name: 'Investments', type: 'income' },
  { id: 'cat-4', name: 'Food & Groceries', type: 'expense' },
  { id: 'cat-5', name: 'Transport', type: 'expense' },
  { id: 'cat-6', name: 'Utilities', type: 'expense' },
  { id: 'cat-7', name: 'Entertainment', type: 'expense' },
  { id: 'cat-8', name: 'Shopping', type: 'expense' },
  { id: 'cat-9', name: 'Health', type: 'expense' },
];

export const mockTransactions: Transaction[] = [
  { id: 'tx-1', type: 'income', amount: 8500000, categoryId: 'cat-1', date: '2025-02-01', notes: 'Monthly salary', createdAt: '2025-02-01T08:00:00Z' },
  { id: 'tx-2', type: 'expense', amount: 450000, categoryId: 'cat-4', date: '2025-02-02', notes: 'Weekly groceries', createdAt: '2025-02-02T09:00:00Z' },
  { id: 'tx-3', type: 'expense', amount: 200000, categoryId: 'cat-5', date: '2025-02-03', notes: 'Fuel', createdAt: '2025-02-03T07:30:00Z' },
  { id: 'tx-4', type: 'income', amount: 1500000, categoryId: 'cat-2', date: '2025-02-05', notes: 'Project payment', createdAt: '2025-02-05T10:00:00Z' },
  { id: 'tx-5', type: 'expense', amount: 350000, categoryId: 'cat-6', date: '2025-02-07', notes: 'Electricity & water', createdAt: '2025-02-07T14:00:00Z' },
  { id: 'tx-6', type: 'expense', amount: 120000, categoryId: 'cat-7', date: '2025-02-08', notes: 'Streaming', createdAt: '2025-02-08T20:00:00Z' },
  { id: 'tx-7', type: 'expense', amount: 500000, categoryId: 'cat-8', date: '2025-02-10', notes: 'Online purchase', createdAt: '2025-02-10T11:00:00Z' },
  { id: 'tx-8', type: 'expense', amount: 150000, categoryId: 'cat-9', date: '2025-02-12', notes: 'Medicine', createdAt: '2025-02-12T09:00:00Z' },
  { id: 'tx-9', type: 'income', amount: 250000, categoryId: 'cat-3', date: '2025-02-14', notes: 'Dividend', createdAt: '2025-02-14T08:00:00Z' },
  { id: 'tx-10', type: 'expense', amount: 180000, categoryId: 'cat-4', date: '2025-02-15', notes: 'Restaurant', createdAt: '2025-02-15T19:00:00Z' },
];

export const mockSavingsGoals: SavingsGoal[] = [
  { id: 'sg-1', name: 'Emergency Fund', targetAmount: 50000000, currentAmount: 25000000, createdAt: '2025-01-01T00:00:00Z' },
  { id: 'sg-2', name: 'Vacation', targetAmount: 15000000, currentAmount: 8000000, deadline: '2025-06-30', createdAt: '2025-01-15T00:00:00Z' },
  { id: 'sg-3', name: 'New Laptop', targetAmount: 12000000, currentAmount: 5000000, createdAt: '2025-02-01T00:00:00Z' },
];
