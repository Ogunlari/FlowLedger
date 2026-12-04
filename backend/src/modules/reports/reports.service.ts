import { Prisma, TransactionType } from '@prisma/client';
import { prisma } from '../../config/database';

export interface ReportRange {
  startDate?: Date;
  endDate?: Date;
}

export interface ReportData {
  range: { startDate: string | null; endDate: string | null };
  totals: {
    income: number;
    expense: number;
    net: number;
    transactionCount: number;
    averageExpense: number;
    averageIncome: number;
  };
  byCategory: {
    categoryId: string | null;
    name: string;
    color: string;
    type: TransactionType;
    amount: number;
    percentage: number;
  }[];
  monthly: { month: string; income: number; expense: number; net: number }[];
}

const monthKey = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

export const getReport = async (userId: string, range: ReportRange): Promise<ReportData> => {
  const where: Prisma.TransactionWhereInput = { userId };

  if (range.startDate || range.endDate) {
    where.date = {
      ...(range.startDate ? { gte: range.startDate } : {}),
      ...(range.endDate ? { lte: range.endDate } : {}),
    };
  }

  const transactions = await prisma.transaction.findMany({
    where,
    orderBy: { date: 'asc' },
    select: {
      type: true,
      amount: true,
      date: true,
      category: { select: { id: true, name: true, color: true } },
    },
  });

  let income = 0;
  let expense = 0;
  let incomeCount = 0;
  let expenseCount = 0;

  const monthlyMap = new Map<string, { income: number; expense: number }>();
  const categoryMap = new Map<
    string,
    { name: string; color: string; type: TransactionType; amount: number }
  >();

  for (const transaction of transactions) {
    const amount = Number(transaction.amount);
    const key = monthKey(transaction.date);
    const bucket = monthlyMap.get(key) ?? { income: 0, expense: 0 };

    if (transaction.type === TransactionType.INCOME) {
      income += amount;
      incomeCount += 1;
      bucket.income += amount;
    } else {
      expense += amount;
      expenseCount += 1;
      bucket.expense += amount;
    }

    monthlyMap.set(key, bucket);

    const categoryKey = `${transaction.type}:${transaction.category?.id ?? 'uncategorized'}`;
    const categoryEntry = categoryMap.get(categoryKey) ?? {
      name: transaction.category?.name ?? 'Uncategorized',
      color: transaction.category?.color ?? '#94a3b8',
      type: transaction.type,
      amount: 0,
    };
    categoryEntry.amount += amount;
    categoryMap.set(categoryKey, categoryEntry);
  }

  const byCategory = Array.from(categoryMap.entries())
    .map(([key, value]) => {
      const categoryId = key.split(':')[1];
      const base = value.type === TransactionType.INCOME ? income : expense;
      return {
        categoryId: categoryId === 'uncategorized' ? null : categoryId,
        name: value.name,
        color: value.color,
        type: value.type,
        amount: Number(value.amount.toFixed(2)),
        percentage: base > 0 ? Number(((value.amount / base) * 100).toFixed(1)) : 0,
      };
    })
    .sort((a, b) => b.amount - a.amount);

  return {
    range: {
      startDate: range.startDate ? range.startDate.toISOString() : null,
      endDate: range.endDate ? range.endDate.toISOString() : null,
    },
    totals: {
      income: Number(income.toFixed(2)),
      expense: Number(expense.toFixed(2)),
      net: Number((income - expense).toFixed(2)),
      transactionCount: transactions.length,
      averageIncome: incomeCount > 0 ? Number((income / incomeCount).toFixed(2)) : 0,
      averageExpense: expenseCount > 0 ? Number((expense / expenseCount).toFixed(2)) : 0,
    },
    byCategory,
    monthly: Array.from(monthlyMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, value]) => ({
        month,
        income: Number(value.income.toFixed(2)),
        expense: Number(value.expense.toFixed(2)),
        net: Number((value.income - value.expense).toFixed(2)),
      })),
  };
};
