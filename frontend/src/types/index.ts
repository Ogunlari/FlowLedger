export type Role = 'USER' | 'ADMIN';
export type TransactionType = 'INCOME' | 'EXPENSE';
export type InvoiceStatus = 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE' | 'CANCELLED';

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: PaginationMeta;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  details?: unknown;
}

export interface Paginated<T> {
  items: T[];
  meta: PaginationMeta;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  businessName: string | null;
  currency: string;
  timezone: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  color: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  transactionCount?: number;
}

export interface CategorySummary {
  id: string;
  name: string;
  color: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
  categoryId: string | null;
  invoiceId: string | null;
  userId: string;
  createdAt: string;
  updatedAt: string;
  category: CategorySummary | null;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Invoice {
  id: string;
  number: string;
  clientName: string;
  clientEmail: string | null;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  notes: string | null;
  total: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
  items: InvoiceItem[];
}
