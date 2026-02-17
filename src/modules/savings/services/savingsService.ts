/**
 * Savings service - API calls for savings module
 */

import { financeTrackerService } from '../../../services/financeTrackerService';
import type { SavingsGoal } from '../types/savings.types';

export const savingsService = {
  async getAll(): Promise<SavingsGoal[]> {
    return financeTrackerService.getSavingsGoals();
  },

  async create(payload: Omit<SavingsGoal, 'id' | 'createdAt'>): Promise<SavingsGoal> {
    return financeTrackerService.createSavingsGoal(payload);
  },

  async update(id: string, payload: Partial<SavingsGoal>): Promise<SavingsGoal | null> {
    return financeTrackerService.updateSavingsGoal(id, payload);
  },

  async delete(id: string): Promise<boolean> {
    return financeTrackerService.deleteSavingsGoal(id);
  },
};
