/**
 * Dashboard service - API calls for dashboard module
 * Replace with real API calls when backend is ready
 */

import { financeTrackerService } from '../../../services/financeTrackerService';
import type { DashboardSummary, MonthlySummary, ExpenseByCategory } from '../types/dashboard.types';

export const dashboardService = {
  async getSummary(): Promise<DashboardSummary> {
    return financeTrackerService.getDashboardSummary();
  },

  async getMonthlyChart(): Promise<MonthlySummary[]> {
    return financeTrackerService.getMonthlyExpenseChart();
  },

  async getExpenseByCategory(): Promise<ExpenseByCategory[]> {
    return financeTrackerService.getExpenseByCategory();
  },

  async getRecentTransactions(limit: number = 10) {
    return financeTrackerService.getRecentTransactions(limit);
  },
};
