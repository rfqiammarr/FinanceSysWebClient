# Personal Finance Tracker - Folder Structure

## Scalable Architecture

```
src/
├── app/                          # App-level configuration
│   ├── App.tsx
│   └── routes.tsx                # Route definitions
│
├── modules/                      # Feature modules (feature-based)
│   ├── dashboard/
│   │   ├── components/           # Module-specific components
│   │   │   ├── DashboardCards.tsx
│   │   │   ├── MonthlyChart.tsx
│   │   │   └── RecentTransactions.tsx
│   │   ├── hooks/
│   │   │   ├── useDashboard.ts
│   │   │   └── useMonthlyChart.ts
│   │   ├── services/
│   │   │   └── dashboardService.ts
│   │   ├── types/
│   │   │   └── dashboard.types.ts
│   │   └── DashboardPage.tsx    # Main page component
│   │
│   ├── transactions/
│   │   ├── components/
│   │   │   ├── TransactionForm.tsx
│   │   │   └── TransactionTable.tsx
│   │   ├── hooks/
│   │   │   ├── useTransactions.ts
│   │   │   └── useTransactionForm.ts
│   │   ├── services/
│   │   │   └── transactionService.ts
│   │   ├── types/
│   │   │   └── transaction.types.ts
│   │   └── TransactionsPage.tsx
│   │
│   ├── categories/
│   │   ├── components/
│   │   │   └── CategoryList.tsx
│   │   ├── hooks/
│   │   │   └── useCategories.ts
│   │   ├── services/
│   │   │   └── categoryService.ts
│   │   ├── types/
│   │   │   └── category.types.ts
│   │   └── CategoriesPage.tsx
│   │
│   └── savings/
│       ├── components/
│       │   └── SavingsGoalCard.tsx
│       ├── hooks/
│       │   └── useSavings.ts
│       ├── services/
│       │   └── savingsService.ts
│       ├── types/
│       │   └── savings.types.ts
│       └── SavingsPage.tsx
│
├── shared/                       # Shared/reusable code
│   ├── components/               # Reusable UI components
│   │   ├── CardStat/
│   │   │   ├── CardStat.tsx
│   │   │   └── CardStat.types.ts
│   │   ├── ConfirmDialog/
│   │   │   ├── ConfirmDialog.tsx
│   │   │   └── ConfirmDialog.types.ts
│   │   ├── PageHeader/
│   │   │   ├── PageHeader.tsx
│   │   │   └── PageHeader.types.ts
│   │   └── index.ts             # Barrel export
│   │
│   ├── hooks/                    # Shared hooks
│   │   ├── useConfirm.ts
│   │   ├── useFormValidation.ts
│   │   └── index.ts
│   │
│   ├── services/                 # Shared services
│   │   ├── api.ts                # API client/base
│   │   └── index.ts
│   │
│   ├── types/                    # Shared types
│   │   ├── common.types.ts
│   │   └── index.ts
│   │
│   └── utils/                    # Utility functions
│       ├── currency.ts
│       ├── date.ts
│       └── index.ts
│
├── components/                   # App-level components
│   └── FinanceTracker/
│       └── TrackerLayout.tsx
│
├── theme/                        # MUI theme
│   └── trackerTheme.ts
│
└── data/                         # Mock data (dev only)
    └── mockData.ts
```

## Principles

1. **Feature-based modules**: Each feature (dashboard, transactions, etc.) is self-contained
2. **Shared components**: Reusable UI components in `shared/components`
3. **Co-location**: Types, services, hooks live with their features
4. **Barrel exports**: Use `index.ts` for clean imports
5. **Separation of concerns**: Clear boundaries between UI, logic, and data

## Reusable Components

### CardStat (`shared/components/CardStat`)
- Displays financial metrics with icon, value, subtitle
- Optional progress bar for savings/goals
- Supports onClick for interactivity

### ConfirmDialog (`shared/components/ConfirmDialog`)
- Reusable confirmation dialogs
- Customizable title, message, details
- Supports async confirm actions

### PageHeader (`shared/components/PageHeader`)
- Consistent page headers
- Title, subtitle, optional action button
- Responsive layout

## Shared Hooks

### useConfirm (`shared/hooks/useConfirm`)
```typescript
const { open, options, confirm, handleConfirm, handleCancel } = useConfirm();
confirm({ message: 'Delete?' }, async () => { await deleteItem(); });
```

### useFormValidation (`shared/hooks/useFormValidation`)
```typescript
const { errors, validate, clearErrors } = useFormValidation({
  rules: {
    amount: [{ validator: (v) => v > 0, message: 'Required' }],
  },
});
```

## Shared Utilities

### currency.ts
- `formatCurrency(amount, currency?, locale?)` - Format as currency
- `parseCurrency(value)` - Parse currency string
- `formatNumber(value, decimals?)` - Format number

### date.ts
- `formatDate(date, format?)` - Format date
- `formatMonth(ym)` - Format YYYY-MM to "Feb '25"
- `getCurrentMonth()` - Current month
- `isThisMonth(date)` - Check if this month

## Import Examples

```typescript
// Shared components
import { CardStat, ConfirmDialog, PageHeader } from '@/shared/components';

// Shared hooks
import { useConfirm } from '@/shared/hooks';

// Shared utilities
import { formatCurrency } from '@/shared/utils';

// Module-specific
import { useTransactions } from '@/modules/transactions/hooks';
import type { Transaction } from '@/modules/transactions/types';
```
