import type { Paginated, Transaction, TransactionType } from '@/types';

export interface TransactionFilters {
  type?: TransactionType | '';
  categoryId?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export interface TransactionInput {
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
  categoryId?: string | null;
  invoiceId?: string | null;
}

export type TransactionListResponse = Paginated<Transaction>;
