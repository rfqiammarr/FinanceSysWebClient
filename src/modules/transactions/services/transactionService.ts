/**
 * Transactions service - API calls for transactions module
 */

import { financeTrackerService } from '../../../services/financeTrackerService';
import type { Transaction, TransactionWithCategory } from '../types/transaction.types';

export const transactionService = {
  async getAll(): Promise<TransactionWithCategory[]> {
    return financeTrackerService.getTransactions();
  },

  async getById(id: string): Promise<TransactionWithCategory | null> {
    const all = await financeTrackerService.getTransactions();
    return all.find((t) => t.id === id) || null;
  },

  async create(payload: Omit<Transaction, 'id' | 'createdAt'>): Promise<Transaction> {
    return financeTrackerService.addTransaction(payload);
  },

  async update(id: string, payload: Partial<Transaction>): Promise<Transaction | null> {
    return financeTrackerService.updateTransaction(id, payload);
  },

  async delete(id: string): Promise<boolean> {
    return financeTrackerService.deleteTransaction(id);
  },
};
