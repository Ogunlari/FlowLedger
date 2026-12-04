import { TransactionType } from '@prisma/client';
import { z } from 'zod';

const optionalDate = z.preprocess(
  (value) => (value === undefined || value === '' ? undefined : value),
  z.coerce.date().optional(),
);

const optionalId = z.preprocess(
  (value) => (value === undefined || value === '' ? null : value),
  z.string().min(1).nullable().optional(),
);

export const transactionQuerySchema = z.object({
  type: z.nativeEnum(TransactionType).optional(),
  categoryId: z.string().min(1).optional(),
  search: z.string().trim().max(120).optional(),
  startDate: optionalDate,
  endDate: optionalDate,
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const createTransactionSchema = z.object({
  type: z.nativeEnum(TransactionType),
  amount: z.coerce.number().positive('Amount must be greater than zero').max(999999999),
  description: z.string().trim().min(1, 'Description is required').max(200),
  date: z.coerce.date(),
  categoryId: optionalId,
  invoiceId: optionalId,
});

export const updateTransactionSchema = createTransactionSchema.partial();

export const transactionParamsSchema = z.object({
  id: z.string().min(1),
});

export type TransactionQuery = z.infer<typeof transactionQuerySchema>;
export type CreateTransactionBody = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionBody = z.infer<typeof updateTransactionSchema>;
