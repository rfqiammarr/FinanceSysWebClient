/**
 * Categories service - API calls for categories module
 */

import { financeTrackerService } from '../../../services/financeTrackerService';
import type { Category } from '../types/category.types';

export const categoryService = {
  async getAll(type?: 'income' | 'expense'): Promise<Category[]> {
    return financeTrackerService.getCategories(type);
  },

  async create(payload: Omit<Category, 'id'>): Promise<Category> {
    return financeTrackerService.createCategory(payload);
  },

  async update(id: string, payload: Partial<Category>): Promise<Category | null> {
    return financeTrackerService.updateCategory(id, payload);
  },

  async delete(id: string): Promise<boolean> {
    return financeTrackerService.deleteCategory(id);
  },
};
