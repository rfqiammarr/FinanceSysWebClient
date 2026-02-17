/**
 * Dashboard module types
 */

export interface DashboardSummary {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
  totalSavings: number;
}

export interface MonthlySummary {
  month: string; // YYYY-MM
  income: number;
  expense: number;
  savings: number;
}

export interface ExpenseByCategory {
  name: string;
  value: number;
}
