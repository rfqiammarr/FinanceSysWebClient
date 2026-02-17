// Types untuk dashboard data
export interface DashboardCard {
  id: string;
  title: string;
  value: string | number;
  description: string;
  icon?: string;
  change?: number;
  changeType?: 'positive' | 'negative' | 'neutral';
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  type: 'income' | 'expense';
  category: string;
}

export interface NavLink {
  label: string;
  icon?: React.ReactNode;
  link: string;
  badge?: string | number;
}

// Finance Dashboard types
export interface KPICardData {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  change?: number;
  changeLabel?: string;
  trend: 'positive' | 'negative' | 'neutral';
  alert?: 'critical' | 'warning' | null;
  icon: string; // icon name for mapping
}

export interface TrialBalanceItem {
  name: string;
  total: number;
  fill?: string;
}

export interface BudgetUtilizationItem {
  costCenter: string;
  used: number;
  budget: number;
  percentage: number;
  alert?: boolean;
}

export interface JournalEntry {
  id: string;
  journalNo: string;
  date: string;
  description: string;
  amount: number;
  status: 'Posted' | 'Draft';
  postedBy?: string;
}

export interface PendingApproval {
  id: string;
  type: string;
  reference: string;
  amount: number;
  requestedBy: string;
  requestedDate: string;
  daysPending: number;
  alert?: boolean;
}
