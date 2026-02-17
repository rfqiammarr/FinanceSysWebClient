# Personal Finance Tracker - Architecture & Folder Structure

## Overview

Scalable, maintainable folder structure following feature-based architecture principles.

## Folder Structure

```
src/
├── modules/                      # Feature modules (self-contained)
│   ├── dashboard/
│   │   ├── components/           # Module-specific components
│   │   ├── hooks/                # Module-specific hooks
│   │   ├── services/             # Module-specific API services
│   │   ├── types/                # Module-specific types
│   │   └── DashboardPage.tsx     # Main page component
│   │
│   ├── transactions/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── TransactionsPage.tsx
│   │
│   ├── categories/
│   │   └── ...
│   │
│   └── savings/
│       └── ...
│
├── shared/                       # Shared/reusable code
│   ├── components/               # Reusable UI components
│   │   ├── CardStat/            # Stat card component
│   │   ├── ConfirmDialog/       # Confirmation dialog
│   │   ├── PageHeader/          # Page header with title/action
│   │   └── index.ts              # Barrel export
│   │
│   ├── hooks/                    # Shared hooks
│   │   ├── useConfirm.ts        # Confirmation dialog hook
│   │   ├── useFormValidation.ts # Form validation hook
│   │   └── index.ts
│   │
│   ├── services/                 # Shared services
│   │   ├── api.ts               # Base API client
│   │   └── index.ts
│   │
│   ├── types/                    # Shared types
│   │   ├── common.types.ts      # Common interfaces
│   │   └── index.ts
│   │
│   └── utils/                    # Utility functions
│       ├── currency.ts          # Currency formatting
│       ├── date.ts              # Date utilities
│       └── index.ts
│
├── components/                    # App-level components
│   └── FinanceTracker/
│       └── TrackerLayout.tsx
│
├── theme/                        # MUI theme configuration
│   └── trackerTheme.ts
│
└── data/                         # Mock data (dev only)
    └── mockData.ts
```

## Reusable Components

### CardStat
- **Location**: `shared/components/CardStat/`
- **Purpose**: Display financial metrics (balance, income, expense, savings)
- **Features**: Icon, subtitle, optional progress bar, clickable

### ConfirmDialog
- **Location**: `shared/components/ConfirmDialog/`
- **Purpose**: Reusable confirmation dialogs for delete/actions
- **Features**: Customizable title, message, details, button colors

### PageHeader
- **Location**: `shared/components/PageHeader/`
- **Purpose**: Consistent page headers with title, subtitle, action button
- **Features**: Responsive layout, optional action button

## Shared Hooks

### useConfirm
- **Location**: `shared/hooks/useConfirm.ts`
- **Purpose**: Manage confirmation dialog state
- **Usage**: `const { open, options, confirm, handleConfirm, handleCancel } = useConfirm();`

### useFormValidation
- **Location**: `shared/hooks/useFormValidation.ts`
- **Purpose**: Form validation with error management
- **Usage**: Define rules, call `validate(values)` to check

## Shared Utilities

### currency.ts
- `formatCurrency(amount, currency?, locale?)` - Format numbers as currency
- `parseCurrency(value)` - Parse currency string to number
- `formatNumber(value, decimals?)` - Format number with decimals

### date.ts
- `formatDate(date, format?)` - Format date using dayjs
- `formatMonth(ym)` - Format YYYY-MM to "Feb '25"
- `getCurrentMonth()` - Get current month as YYYY-MM
- `isThisMonth(date)` - Check if date is in current month

## Module Structure Example

Each module follows this pattern:

```
modules/dashboard/
├── components/
│   ├── DashboardCards.tsx
│   ├── MonthlyChart.tsx
│   └── RecentTransactions.tsx
├── hooks/
│   ├── useDashboard.ts          # Fetch dashboard summary
│   └── useMonthlyChart.ts       # Fetch chart data
├── services/
│   └── dashboardService.ts       # API calls for dashboard
├── types/
│   └── dashboard.types.ts        # Dashboard-specific types
└── DashboardPage.tsx            # Main page component
```

## Import Examples

```typescript
// Shared components
import { CardStat, ConfirmDialog, PageHeader } from '@/shared/components';

// Shared hooks
import { useConfirm, useFormValidation } from '@/shared/hooks';

// Shared utilities
import { formatCurrency, formatDate } from '@/shared/utils';

// Shared types
import type { TransactionType, BaseEntity } from '@/shared/types';

// Module-specific
import { useTransactions } from '@/modules/transactions/hooks';
import type { Transaction } from '@/modules/transactions/types';
```

## Benefits

1. **Scalability**: Easy to add new modules without affecting others
2. **Maintainability**: Clear separation of concerns
3. **Reusability**: Shared components/hooks/utils reduce duplication
4. **Type Safety**: TypeScript interfaces ensure consistency
5. **Testability**: Isolated modules are easier to test
