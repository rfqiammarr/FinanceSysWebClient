/**
 * Categories module types
 */

import type { CategoryType } from '@/shared/types';

export interface Category {
  id: string;
  name: string;
  type: CategoryType;
  icon?: string;
}

export interface CategoryFormData {
  name: string;
  type: CategoryType;
}
