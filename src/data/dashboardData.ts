import type {
  KPICardData,
  TrialBalanceItem,
  BudgetUtilizationItem,
  JournalEntry,
  PendingApproval,
} from '../types/dashboard';

export const kpiCards: KPICardData[] = [
  {
    id: '1',
    title: 'Total Revenue',
    value: 'Rp 2.450.000.000',
    subtitle: 'Current month',
    change: 8.2,
    changeLabel: 'vs last month',
    trend: 'positive',
    icon: 'revenue',
  },
  {
    id: '2',
    title: 'Total Expense',
    value: 'Rp 1.890.000.000',
    subtitle: 'Current month',
    change: 3.1,
    changeLabel: 'vs last month',
    trend: 'negative',
    icon: 'expense',
  },
  {
    id: '3',
    title: 'Net Profit / Loss',
    value: 'Rp 560.000.000',
    subtitle: 'Current month',
    change: 15.4,
    changeLabel: 'vs last month',
    trend: 'positive',
    icon: 'profit',
  },
  {
    id: '4',
    title: 'Remaining Budget',
    value: 'Rp 310.000.000',
    subtitle: 'YTD available',
    change: -12,
    changeLabel: 'vs allocated',
    trend: 'negative',
    alert: 'warning',
    icon: 'budget',
  },
];

export const trialBalanceData: TrialBalanceItem[] = [
  { name: 'Assets', total: 12500000000, fill: '#2383e2' },
  { name: 'Liabilities', total: 7200000000, fill: '#6f6e6b' },
  { name: 'Equity', total: 3800000000, fill: '#2e7d32' },
  { name: 'Revenue', total: 4500000000, fill: '#1565c0' },
  { name: 'Expenses', total: 4100000000, fill: '#c62828' },
];

export const budgetUtilizationData: BudgetUtilizationItem[] = [
  { costCenter: 'Operations', used: 85, budget: 100, percentage: 85, alert: true },
  { costCenter: 'Marketing', used: 72, budget: 100, percentage: 72 },
  { costCenter: 'IT', used: 68, budget: 100, percentage: 68 },
  { costCenter: 'HR', used: 45, budget: 100, percentage: 45 },
  { costCenter: 'Finance', used: 92, budget: 100, percentage: 92, alert: true },
  { costCenter: 'R&D', used: 58, budget: 100, percentage: 58 },
];

export const recentJournals: JournalEntry[] = [
  { id: '1', journalNo: 'JNL-2025-00142', date: '2025-02-15', description: 'Monthly payroll allocation', amount: 425000000, status: 'Posted', postedBy: 'A. Ibraheem' },
  { id: '2', journalNo: 'JNL-2025-00141', date: '2025-02-14', description: 'Office supplies & utilities', amount: 18500000, status: 'Posted', postedBy: 'A. Ibraheem' },
  { id: '3', journalNo: 'JNL-2025-00140', date: '2025-02-13', description: 'Customer invoice batch #Feb-02', amount: 320000000, status: 'Posted', postedBy: 'S. Wijaya' },
  { id: '4', journalNo: 'JNL-2025-00139', date: '2025-02-12', description: 'Depreciation - Equipment', amount: 12000000, status: 'Posted', postedBy: 'A. Ibraheem' },
  { id: '5', journalNo: 'JNL-2025-00138', date: '2025-02-11', description: 'Vendor payment - PT ABC', amount: 78000000, status: 'Posted', postedBy: 'S. Wijaya' },
  { id: '6', journalNo: 'JNL-2025-00137', date: '2025-02-10', description: 'Bank charges & fees', amount: 2500000, status: 'Posted', postedBy: 'A. Ibraheem' },
  { id: '7', journalNo: 'JNL-2025-00136', date: '2025-02-09', description: 'Prepaid insurance', amount: 45000000, status: 'Posted', postedBy: 'A. Ibraheem' },
  { id: '8', journalNo: 'JNL-2025-00135', date: '2025-02-08', description: 'Sales returns', amount: -15000000, status: 'Posted', postedBy: 'S. Wijaya' },
  { id: '9', journalNo: 'JNL-2025-00134', date: '2025-02-07', description: 'Rent expense - Feb', amount: 65000000, status: 'Posted', postedBy: 'A. Ibraheem' },
  { id: '10', journalNo: 'JNL-2025-00133', date: '2025-02-06', description: 'Accrued interest', amount: 8200000, status: 'Posted', postedBy: 'A. Ibraheem' },
];

export const pendingApprovals: PendingApproval[] = [
  { id: '1', type: 'Expense', reference: 'EXP-2025-0892', amount: 125000000, requestedBy: 'B. Santoso', requestedDate: '2025-02-10', daysPending: 5, alert: true },
  { id: '2', type: 'Journal', reference: 'JNL-2025-00143', amount: 45000000, requestedBy: 'S. Wijaya', requestedDate: '2025-02-12', daysPending: 3 },
  { id: '3', type: 'Vendor Payment', reference: 'PAY-2025-0341', amount: 280000000, requestedBy: 'D. Kusuma', requestedDate: '2025-02-08', daysPending: 7, alert: true },
  { id: '4', type: 'Expense', reference: 'EXP-2025-0893', amount: 8500000, requestedBy: 'A. Putri', requestedDate: '2025-02-14', daysPending: 1 },
  { id: '5', type: 'Journal', reference: 'JNL-2025-00144', amount: 0, requestedBy: 'A. Ibraheem', requestedDate: '2025-02-15', daysPending: 0 },
];
