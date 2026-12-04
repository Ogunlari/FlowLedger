import { InvoiceStatus, TransactionType } from '@prisma/client';
import { prisma } from '../../config/database';

const monthKey = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

const startOfMonthsAgo = (months: number): Date => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() - months, 1);
};

export interface DashboardData {
  summary: {
    totalIncome: number;
    totalExpenses: number;
    balance: number;
    transactionCount: number;
    invoiceCount: number;
    outstandingAmount: number;
    monthIncome: number;
    monthExpenses: number;
  };
  monthly: { month: string; income: number; expense: number; net: number }[];
  expenseByCategory: { categoryId: string | null; name: string; color: string; amount: number }[];
  recentTransactions: {
    id: string;
    type: TransactionType;
    amount: number;
    description: string;
    date: Date;
    category: { id: string; name: string; color: string } | null;
  }[];
}

export const getDashboard = async (userId: string): Promise<DashboardData> => {
  const startOfMonth = startOfMonthsAgo(0);
  const seriesStart = startOfMonthsAgo(5);

  const incomeAgg = await prisma.transaction.aggregate({
    where: { userId, type: TransactionType.INCOME },
    _sum: { amount: true },
  });

  const expenseAgg = await prisma.transaction.aggregate({
    where: { userId, type: TransactionType.EXPENSE },
    _sum: { amount: true },
  });

  const [transactionCount, invoiceCount, outstandingAgg] = await Promise.all([
    prisma.transaction.count({ where: { userId } }),
    prisma.invoice.count({ where: { userId } }),
    prisma.invoice.aggregate({
      where: {
        userId,
        status: { in: [InvoiceStatus.SENT, InvoiceStatus.OVERDUE] },
      },
      _sum: { total: true },
    }),
  ]);

  const recentTransactions = await prisma.transaction.findMany({
    where: { userId },
    orderBy: { date: 'desc' },
    take: 5,
    select: {
      id: true,
      type: true,
      amount: true,
      description: true,
      date: true,
      category: { select: { id: true, name: true, color: true } },
    },
  });

  const seriesTransactions = await prisma.transaction.findMany({
    where: { userId, date: { gte: seriesStart } },
    select: {
      type: true,
      amount: true,
      date: true,
      category: { select: { id: true, name: true, color: true } },
    },
  });

  const monthlyMap = new Map<string, { income: number; expense: number }>();

  for (let index = 5; index >= 0; index -= 1) {
    monthlyMap.set(monthKey(startOfMonthsAgo(index)), { income: 0, expense: 0 });
  }

  const categoryMap = new Map<string, { name: string; color: string; amount: number }>();
  let monthIncome = 0;
  let monthExpenses = 0;

  for (const transaction of seriesTransactions) {
    const amount = Number(transaction.amount);
    const key = monthKey(transaction.date);
    const bucket = monthlyMap.get(key);

    if (bucket) {
      if (transaction.type === TransactionType.INCOME) bucket.income += amount;
      else bucket.expense += amount;
    }

    if (transaction.date >= startOfMonth) {
      if (transaction.type === TransactionType.INCOME) monthIncome += amount;
      else monthExpenses += amount;
    }

    if (transaction.type === TransactionType.EXPENSE) {
      const categoryId = transaction.category?.id ?? 'uncategorized';
      const existing = categoryMap.get(categoryId) ?? {
        name: transaction.category?.name ?? 'Uncategorized',
        color: transaction.category?.color ?? '#94a3b8',
        amount: 0,
      };
      existing.amount += amount;
      categoryMap.set(categoryId, existing);
    }
  }

  const totalIncome = Number(incomeAgg._sum.amount ?? 0);
  const totalExpenses = Number(expenseAgg._sum.amount ?? 0);

  return {
    summary: {
      totalIncome,
      totalExpenses,
      balance: Number((totalIncome - totalExpenses).toFixed(2)),
      transactionCount,
      invoiceCount,
      outstandingAmount: Number(outstandingAgg._sum.total ?? 0),
      monthIncome: Number(monthIncome.toFixed(2)),
      monthExpenses: Number(monthExpenses.toFixed(2)),
    },
    monthly: Array.from(monthlyMap.entries()).map(([month, value]) => ({
      month,
      income: Number(value.income.toFixed(2)),
      expense: Number(value.expense.toFixed(2)),
      net: Number((value.income - value.expense).toFixed(2)),
    })),
    expenseByCategory: Array.from(categoryMap.entries())
      .map(([categoryId, value]) => ({
        categoryId: categoryId === 'uncategorized' ? null : categoryId,
        name: value.name,
        color: value.color,
        amount: Number(value.amount.toFixed(2)),
      }))
      .sort((a, b) => b.amount - a.amount),
    recentTransactions: recentTransactions.map((transaction) => ({
      ...transaction,
      amount: Number(transaction.amount),
    })),
  };
};
