/**
 * Transactions module types
 */

import type { TransactionType } from '@/shared/types';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  categoryId: string;
  date: string; // ISO date
  notes: string;
  createdAt: string;
}

export interface TransactionWithCategory extends Transaction {
  categoryName: string;
}

export interface TransactionFormData {
  type: TransactionType;
  amount: string;
  categoryId: string;
  date: string;
  notes: string;
}
