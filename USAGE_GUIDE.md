# Personal Finance Tracker - Usage Guide

## Folder Structure Overview

The app follows a **feature-based modular architecture** with shared components, hooks, and utilities.

## Quick Start

### Using Shared Components

```typescript
import { CardStat, ConfirmDialog, PageHeader } from '@/shared/components';
import { formatCurrency } from '@/shared/utils';
import { useConfirm } from '@/shared/hooks';

// In your component
<PageHeader
  title="Transactions"
  subtitle="Manage income and expenses"
  action={{
    label: 'Add Transaction',
    icon: <AddIcon />,
    onClick: handleAdd,
  }}
/>

<CardStat
  title="Total Balance"
  value={formatCurrency(balance)}
  subtitle="Available now"
  icon={<AccountBalanceIcon />}
  color="primary"
/>

const { open, options, confirm, handleConfirm, handleCancel } = useConfirm();
<ConfirmDialog
  open={open}
  title={options.title || 'Confirm'}
  message={options.message}
  onConfirm={handleConfirm}
  onCancel={handleCancel}
/>
```

### Using Module Hooks

```typescript
import { useTransactions } from '@/modules/transactions/hooks';
import { useCategories } from '@/modules/categories/hooks';
import { useDashboard } from '@/modules/dashboard/hooks';
import { useSavings } from '@/modules/savings/hooks';

// In your component
const { transactions, loading, error, refetch } = useTransactions();
const { categories, loading: catLoading } = useCategories('expense');
const { summary, loading: dashLoading } = useDashboard();
const { goals, loading: savingsLoading } = useSavings();
```

### Using Module Services

```typescript
import { transactionService } from '@/modules/transactions/services';
import { categoryService } from '@/modules/categories/services';

// In your component or hook
await transactionService.create({ type: 'expense', amount: 1000, ... });
await categoryService.delete(categoryId);
```

## Module Structure

Each module (`dashboard`, `transactions`, `categories`, `savings`) contains:

- **components/** - Module-specific UI components
- **hooks/** - Custom hooks for data fetching/state
- **services/** - API service layer
- **types/** - TypeScript interfaces
- **Page.tsx** - Main page component

## Benefits

✅ **Scalable**: Easy to add new features  
✅ **Maintainable**: Clear organization  
✅ **Reusable**: Shared components reduce duplication  
✅ **Type-safe**: Full TypeScript support  
✅ **Testable**: Isolated modules  
