/**
 * Savings hook - manages savings goals
 */

import { useState, useEffect, useCallback } from 'react';
import { financeTrackerService } from '../../../services/financeTrackerService';
import type { SavingsGoal } from '../types/savings.types';

export function useSavings() {
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadGoals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await financeTrackerService.getSavingsGoals();
      setGoals(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load savings goals');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGoals();
  }, [loadGoals]);

  return {
    goals,
    loading,
    error,
    refetch: loadGoals,
  };
}
