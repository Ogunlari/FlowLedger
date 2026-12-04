import type { TransactionType } from '@/types';

export interface DashboardSummary {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  transactionCount: number;
  invoiceCount: number;
  outstandingAmount: number;
  monthIncome: number;
  monthExpenses: number;
}

export interface MonthlyPoint {
  month: string;
  income: number;
  expense: number;
  net: number;
}

export interface ExpenseCategoryPoint {
  categoryId: string | null;
  name: string;
  color: string;
  amount: number;
}

export interface RecentTransaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
  category: { id: string; name: string; color: string } | null;
}

export interface DashboardData {
  summary: DashboardSummary;
  monthly: MonthlyPoint[];
  expenseByCategory: ExpenseCategoryPoint[];
  recentTransactions: RecentTransaction[];
}
