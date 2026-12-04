import { Prisma, TransactionType } from '@prisma/client';

export interface TransactionFilters {
  type?: TransactionType;
  categoryId?: string;
  search?: string;
  startDate?: Date;
  endDate?: Date;
  page: number;
  limit: number;
}

export interface CreateTransactionInput {
  type: TransactionType;
  amount: number;
  description: string;
  date: Date;
  categoryId?: string | null;
  invoiceId?: string | null;
}

export interface UpdateTransactionInput extends Partial<CreateTransactionInput> {}

export interface CategorySummary {
  id: string;
  name: string;
  color: string;
}

export type TransactionWithCategory = Prisma.TransactionGetPayload<{
  include: { category: { select: { id: true; name: true; color: true } } };
}>;

export interface SerializedTransaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: Date;
  categoryId: string | null;
  invoiceId: string | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  category: CategorySummary | null;
}
