/**
 * Personal Finance Tracker - Mock API service layer
 */

import type { Transaction, Category, SavingsGoal, DashboardSummary, MonthlySummary } from '../types/financeTracker';
import { mockCategories, mockTransactions, mockSavingsGoals } from '../data/financeTrackerData';

let transactions = [...mockTransactions];
let categories = [...mockCategories];
let savingsGoals = [...mockSavingsGoals];

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

function getCategoryById(id: string) {
  return categories.find((c) => c.id === id) ?? null;
}

export const financeTrackerService = {
  // Dashboard
  async getDashboardSummary(): Promise<DashboardSummary> {
    await delay(200);
    const income = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const totalSavings = savingsGoals.reduce((s, g) => s + g.currentAmount, 0);
    return {
      totalBalance: income - expense,
      totalIncome: income,
      totalExpense: expense,
      totalSavings,
    };
  },

  async getMonthlyExpenseChart(): Promise<MonthlySummary[]> {
    await delay(150);
    const byMonth: Record<string, { income: number; expense: number }> = {};
    transactions.forEach((t) => {
      const month = t.date.slice(0, 7);
      if (!byMonth[month]) byMonth[month] = { income: 0, expense: 0 };
      if (t.type === 'income') byMonth[month].income += t.amount;
      else byMonth[month].expense += t.amount;
    });
    return Object.entries(byMonth)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([month, v]) => ({
        month,
        income: v.income,
        expense: v.expense,
        savings: v.income - v.expense,
      }));
  },

  async getThisMonthSummary(): Promise<{ incomeThisMonth: number; expenseThisMonth: number }> {
    await delay(100);
    const now = new Date();
    const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    let income = 0;
    let expense = 0;
    transactions.forEach((t) => {
      if (t.date.startsWith(thisMonth)) {
        if (t.type === 'income') income += t.amount;
        else expense += t.amount;
      }
    });
    return { incomeThisMonth: income, expenseThisMonth: expense };
  },

  async getSavingsProgress(): Promise<{ current: number; target: number; percent: number }> {
    await delay(100);
    const current = savingsGoals.reduce((s, g) => s + g.currentAmount, 0);
    const target = savingsGoals.reduce((s, g) => s + g.targetAmount, 0);
    const percent = target > 0 ? Math.round((current / target) * 100) : 0;
    return { current, target, percent };
  },

  async getExpenseByCategory(): Promise<{ name: string; value: number }[]> {
    await delay(100);
    const byCat: Record<string, number> = {};
    transactions.forEach((t) => {
      if (t.type !== 'expense') return;
      const cat = getCategoryById(t.categoryId);
      const name = cat?.name ?? 'Other';
      byCat[name] = (byCat[name] ?? 0) + t.amount;
    });
    return Object.entries(byCat).map(([name, value]) => ({ name, value }));
  },

  async getRecentTransactions(limit = 10): Promise<(Transaction & { categoryName: string })[]> {
    await delay(150);
    const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
    return sorted.map((t) => ({
      ...t,
      categoryName: getCategoryById(t.categoryId)?.name ?? '—',
    }));
  },

  // Transactions
  async getTransactions(): Promise<(Transaction & { categoryName: string })[]> {
    await delay(200);
    const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));
    return sorted.map((t) => ({
      ...t,
      categoryName: getCategoryById(t.categoryId)?.name ?? '—',
    }));
  },

  async addTransaction(t: Omit<Transaction, 'id' | 'createdAt'>): Promise<Transaction> {
    await delay(250);
    const newTx: Transaction = {
      ...t,
      id: `tx-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    transactions = [newTx, ...transactions];
    return newTx;
  },

  async updateTransaction(id: string, payload: Partial<Transaction>): Promise<Transaction | null> {
    await delay(200);
    const i = transactions.findIndex((t) => t.id === id);
    if (i === -1) return null;
    transactions[i] = { ...transactions[i], ...payload };
    return transactions[i];
  },

  async deleteTransaction(id: string): Promise<boolean> {
    await delay(150);
    const prev = transactions.length;
    transactions = transactions.filter((t) => t.id !== id);
    return transactions.length < prev;
  },

  // Categories
  async getCategories(type?: 'income' | 'expense'): Promise<Category[]> {
    await delay(150);
    if (type) return categories.filter((c) => c.type === type);
    return [...categories];
  },

  async createCategory(payload: Omit<Category, 'id'>): Promise<Category> {
    await delay(200);
    const newCat: Category = { ...payload, id: `cat-${Date.now()}` };
    categories = [...categories, newCat];
    return newCat;
  },

  async updateCategory(id: string, payload: Partial<Category>): Promise<Category | null> {
    await delay(200);
    const i = categories.findIndex((c) => c.id === id);
    if (i === -1) return null;
    categories[i] = { ...categories[i], ...payload };
    return categories[i];
  },

  async deleteCategory(id: string): Promise<boolean> {
    await delay(150);
    const inUse = transactions.some((t) => t.categoryId === id);
    if (inUse) throw new Error('Category is in use by transactions.');
    const prev = categories.length;
    categories = categories.filter((c) => c.id !== id);
    return categories.length < prev;
  },

  // Savings
  async getSavingsGoals(): Promise<SavingsGoal[]> {
    await delay(150);
    return [...savingsGoals];
  },

  async createSavingsGoal(payload: Omit<SavingsGoal, 'id' | 'createdAt'>): Promise<SavingsGoal> {
    await delay(200);
    const newGoal: SavingsGoal = {
      ...payload,
      id: `sg-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    savingsGoals = [...savingsGoals, newGoal];
    return newGoal;
  },

  async updateSavingsGoal(id: string, payload: Partial<SavingsGoal>): Promise<SavingsGoal | null> {
    await delay(200);
    const i = savingsGoals.findIndex((g) => g.id === id);
    if (i === -1) return null;
    savingsGoals[i] = { ...savingsGoals[i], ...payload };
    return savingsGoals[i];
  },

  async deleteSavingsGoal(id: string): Promise<boolean> {
    await delay(150);
    const prev = savingsGoals.length;
    savingsGoals = savingsGoals.filter((g) => g.id !== id);
    return savingsGoals.length < prev;
  },
};
