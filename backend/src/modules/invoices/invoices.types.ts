import { InvoiceStatus, Prisma } from '@prisma/client';

export interface InvoiceItemInput {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateInvoiceInput {
  number?: string;
  clientName: string;
  clientEmail?: string | null;
  status?: InvoiceStatus;
  issueDate?: Date;
  dueDate: Date;
  notes?: string | null;
  items: InvoiceItemInput[];
}

export type UpdateInvoiceInput = Partial<
  Omit<CreateInvoiceInput, 'items'> & { items: InvoiceItemInput[] }
>;

export interface InvoiceFilters {
  status?: InvoiceStatus;
  search?: string;
  page: number;
  limit: number;
}

export type InvoiceWithItems = Prisma.InvoiceGetPayload<{ include: { items: true } }>;

export interface SerializedInvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface SerializedInvoice {
  id: string;
  number: string;
  clientName: string;
  clientEmail: string | null;
  status: InvoiceStatus;
  issueDate: Date;
  dueDate: Date;
  notes: string | null;
  total: number;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  items: SerializedInvoiceItem[];
}
