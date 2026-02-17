/**
 * Savings module types
 */

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string; // ISO date
  createdAt: string;
}

export interface SavingsGoalFormData {
  name: string;
  targetAmount: string;
  currentAmount: string;
  deadline?: string;
}
