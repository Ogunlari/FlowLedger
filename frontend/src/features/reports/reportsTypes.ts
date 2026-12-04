import type { TransactionType } from '@/types';

export interface ReportRange {
  startDate?: string;
  endDate?: string;
}

export interface ReportTotals {
  income: number;
  expense: number;
  net: number;
  transactionCount: number;
  averageExpense: number;
  averageIncome: number;
}

export interface ReportCategory {
  categoryId: string | null;
  name: string;
  color: string;
  type: TransactionType;
  amount: number;
  percentage: number;
}

export interface ReportMonthly {
  month: string;
  income: number;
  expense: number;
  net: number;
}

export interface ReportData {
  range: { startDate: string | null; endDate: string | null };
  totals: ReportTotals;
  byCategory: ReportCategory[];
  monthly: ReportMonthly[];
}
