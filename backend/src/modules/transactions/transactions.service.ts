import { Prisma } from '@prisma/client';
import { prisma } from '../../config/database';
import { AppError } from '../../utils/AppError';
import {
  CreateTransactionInput,
  SerializedTransaction,
  TransactionFilters,
  TransactionWithCategory,
  UpdateTransactionInput,
} from './transactions.types';

const transactionInclude = {
  category: { select: { id: true, name: true, color: true } },
} satisfies Prisma.TransactionInclude;

const serialize = (transaction: TransactionWithCategory): SerializedTransaction => ({
  ...transaction,
  amount: Number(transaction.amount),
});

const assertCategoryOwnership = async (
  userId: string,
  categoryId?: string | null,
): Promise<void> => {
  if (!categoryId) return;

  const category = await prisma.category.findFirst({
    where: { id: categoryId, userId },
    select: { id: true },
  });

  if (!category) {
    throw AppError.badRequest('Category not found');
  }
};

export const listTransactions = async (
  userId: string,
  filters: TransactionFilters,
): Promise<{ items: SerializedTransaction[]; total: number }> => {
  const where: Prisma.TransactionWhereInput = { userId };

  if (filters.type) where.type = filters.type;
  if (filters.categoryId) where.categoryId = filters.categoryId;
  if (filters.search) {
    where.description = { contains: filters.search, mode: 'insensitive' };
  }
  if (filters.startDate || filters.endDate) {
    where.date = {
      ...(filters.startDate ? { gte: filters.startDate } : {}),
      ...(filters.endDate ? { lte: filters.endDate } : {}),
    };
  }

  const skip = (filters.page - 1) * filters.limit;

  const [items, total] = await prisma.$transaction([
    prisma.transaction.findMany({
      where,
      include: transactionInclude,
      orderBy: { date: 'desc' },
      skip,
      take: filters.limit,
    }),
    prisma.transaction.count({ where }),
  ]);

  return { items: items.map(serialize), total };
};

export const getTransactionById = async (
  userId: string,
  id: string,
): Promise<SerializedTransaction> => {
  const transaction = await prisma.transaction.findFirst({
    where: { id, userId },
    include: transactionInclude,
  });

  if (!transaction) {
    throw AppError.notFound('Transaction not found');
  }

  return serialize(transaction);
};

export const createTransaction = async (
  userId: string,
  input: CreateTransactionInput,
): Promise<SerializedTransaction> => {
  await assertCategoryOwnership(userId, input.categoryId);

  const transaction = await prisma.transaction.create({
    data: {
      userId,
      type: input.type,
      amount: input.amount,
      description: input.description,
      date: input.date,
      categoryId: input.categoryId ?? null,
      invoiceId: input.invoiceId ?? null,
    },
    include: transactionInclude,
  });

  return serialize(transaction);
};

export const updateTransaction = async (
  userId: string,
  id: string,
  input: UpdateTransactionInput,
): Promise<SerializedTransaction> => {
  await getTransactionById(userId, id);
  await assertCategoryOwnership(userId, input.categoryId);

  const transaction = await prisma.transaction.update({
    where: { id },
    data: {
      ...(input.type !== undefined ? { type: input.type } : {}),
      ...(input.amount !== undefined ? { amount: input.amount } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      ...(input.date !== undefined ? { date: input.date } : {}),
      ...(input.categoryId !== undefined ? { categoryId: input.categoryId } : {}),
      ...(input.invoiceId !== undefined ? { invoiceId: input.invoiceId } : {}),
    },
    include: transactionInclude,
  });

  return serialize(transaction);
};

export const deleteTransaction = async (userId: string, id: string): Promise<void> => {
  await getTransactionById(userId, id);
  await prisma.transaction.delete({ where: { id } });
};
