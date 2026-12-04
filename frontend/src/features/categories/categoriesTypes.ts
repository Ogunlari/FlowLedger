import type { Category, TransactionType } from '@/types';

export interface CategoryInput {
  name: string;
  type: TransactionType;
  color?: string;
}

export type { Category };
