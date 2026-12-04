import type { Invoice, InvoiceStatus, Paginated } from '@/types';

export interface InvoiceFilters {
  status?: InvoiceStatus | '';
  search?: string;
  page?: number;
  limit?: number;
}

export interface InvoiceItemInput {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceInput {
  number?: string;
  clientName: string;
  clientEmail?: string | null;
  status?: InvoiceStatus;
  issueDate?: string;
  dueDate: string;
  notes?: string | null;
  items: InvoiceItemInput[];
}

export type InvoiceListResponse = Paginated<Invoice>;
