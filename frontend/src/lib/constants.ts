import type { InvoiceStatus, TransactionType } from '@/types';

export const API_BASE_URL = import.meta.env.VITE_API_URL ?? '/api';

export const TOKEN_STORAGE_KEY = 'flowledger_token';
export const USER_STORAGE_KEY = 'flowledger_user';

export const PAGE_SIZE = 10;

export const TRANSACTION_TYPES: { value: TransactionType; label: string }[] = [
  { value: 'INCOME', label: 'Income' },
  { value: 'EXPENSE', label: 'Expense' },
];

export const TRANSACTION_TYPE_LABELS: Record<TransactionType, string> = {
  INCOME: 'Income',
  EXPENSE: 'Expense',
};

export const INVOICE_STATUSES: { value: InvoiceStatus; label: string }[] = [
  { value: 'DRAFT', label: 'Draft' },
  { value: 'SENT', label: 'Sent' },
  { value: 'PAID', label: 'Paid' },
  { value: 'OVERDUE', label: 'Overdue' },
  { value: 'CANCELLED', label: 'Cancelled' },
];

export const INVOICE_STATUS_LABELS: Record<InvoiceStatus, string> = {
  DRAFT: 'Draft',
  SENT: 'Sent',
  PAID: 'Paid',
  OVERDUE: 'Overdue',
  CANCELLED: 'Cancelled',
};

export const INVOICE_STATUS_VARIANTS: Record<
  InvoiceStatus,
  'neutral' | 'info' | 'success' | 'warning' | 'danger'
> = {
  DRAFT: 'neutral',
  SENT: 'info',
  PAID: 'success',
  OVERDUE: 'warning',
  CANCELLED: 'danger',
};

export const CURRENCIES = [
  'USD',
  'EUR',
  'GBP',
  'NGN',
  'CAD',
  'AUD',
  'JPY',
  'INR',
  'ZAR',
  'KES',
];

export const DEFAULT_CATEGORY_COLORS = [
  '#6366f1',
  '#22c55e',
  '#ef4444',
  '#f97316',
  '#0ea5e9',
  '#8b5cf6',
  '#14b8a6',
  '#eab308',
  '#ec4899',
  '#64748b',
];

export const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', icon: '▦' },
  { label: 'Transactions', path: '/transactions', icon: '⇄' },
  { label: 'Invoices', path: '/invoices', icon: '▤' },
  { label: 'Reports', path: '/reports', icon: '◔' },
  { label: 'Settings', path: '/settings', icon: '⚙' },
];
