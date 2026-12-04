import { InvoiceStatus, Prisma } from '@prisma/client';
import { prisma } from '../../config/database';
import { AppError } from '../../utils/AppError';
import {
  CreateInvoiceInput,
  InvoiceFilters,
  InvoiceWithItems,
  SerializedInvoice,
  UpdateInvoiceInput,
} from './invoices.types';

const invoiceInclude = { items: true } satisfies Prisma.InvoiceInclude;

const serialize = (invoice: InvoiceWithItems): SerializedInvoice => ({
  ...invoice,
  total: Number(invoice.total),
  items: invoice.items.map((item) => ({
    ...item,
    unitPrice: Number(item.unitPrice),
  })),
});

const computeTotal = (items: { quantity: number; unitPrice: number }[]): number =>
  Number(items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0).toFixed(2));

const generateInvoiceNumber = async (userId: string): Promise<string> => {
  const count = await prisma.invoice.count({ where: { userId } });
  let sequence = count + 1;

  // Ensure uniqueness even after deletions.
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const number = `INV-${String(sequence).padStart(4, '0')}`;
    const exists = await prisma.invoice.findUnique({
      where: { userId_number: { userId, number } },
      select: { id: true },
    });
    if (!exists) return number;
    sequence += 1;
  }
};

export const listInvoices = async (
  userId: string,
  filters: InvoiceFilters,
): Promise<{ items: SerializedInvoice[]; total: number }> => {
  const where: Prisma.InvoiceWhereInput = { userId };

  if (filters.status) where.status = filters.status;
  if (filters.search) {
    where.OR = [
      { number: { contains: filters.search, mode: 'insensitive' } },
      { clientName: { contains: filters.search, mode: 'insensitive' } },
    ];
  }

  const skip = (filters.page - 1) * filters.limit;

  const [items, total] = await prisma.$transaction([
    prisma.invoice.findMany({
      where,
      include: invoiceInclude,
      orderBy: { issueDate: 'desc' },
      skip,
      take: filters.limit,
    }),
    prisma.invoice.count({ where }),
  ]);

  return { items: items.map(serialize), total };
};

export const getInvoiceById = async (
  userId: string,
  id: string,
): Promise<SerializedInvoice> => {
  const invoice = await prisma.invoice.findFirst({
    where: { id, userId },
    include: invoiceInclude,
  });

  if (!invoice) {
    throw AppError.notFound('Invoice not found');
  }

  return serialize(invoice);
};

export const createInvoice = async (
  userId: string,
  input: CreateInvoiceInput,
): Promise<SerializedInvoice> => {
  const number = input.number ?? (await generateInvoiceNumber(userId));
  const total = computeTotal(input.items);

  const invoice = await prisma.invoice.create({
    data: {
      userId,
      number,
      clientName: input.clientName,
      clientEmail: input.clientEmail ?? null,
      status: input.status ?? InvoiceStatus.DRAFT,
      issueDate: input.issueDate ?? new Date(),
      dueDate: input.dueDate,
      notes: input.notes ?? null,
      total,
      items: {
        create: input.items.map((item) => ({
          description: item.description,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
      },
    },
    include: invoiceInclude,
  });

  return serialize(invoice);
};

export const updateInvoice = async (
  userId: string,
  id: string,
  input: UpdateInvoiceInput,
): Promise<SerializedInvoice> => {
  await getInvoiceById(userId, id);

  const total = input.items ? computeTotal(input.items) : undefined;

  const invoice = await prisma.invoice.update({
    where: { id },
    data: {
      ...(input.number !== undefined ? { number: input.number } : {}),
      ...(input.clientName !== undefined ? { clientName: input.clientName } : {}),
      ...(input.clientEmail !== undefined ? { clientEmail: input.clientEmail } : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(input.issueDate !== undefined ? { issueDate: input.issueDate } : {}),
      ...(input.dueDate !== undefined ? { dueDate: input.dueDate } : {}),
      ...(input.notes !== undefined ? { notes: input.notes } : {}),
      ...(total !== undefined ? { total } : {}),
      ...(input.items
        ? {
            items: {
              deleteMany: {},
              create: input.items.map((item) => ({
                description: item.description,
                quantity: item.quantity,
                unitPrice: item.unitPrice,
              })),
            },
          }
        : {}),
    },
    include: invoiceInclude,
  });

  return serialize(invoice);
};

export const deleteInvoice = async (userId: string, id: string): Promise<void> => {
  await getInvoiceById(userId, id);
  await prisma.invoice.delete({ where: { id } });
};
