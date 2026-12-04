export const routePaths = {
  login: '/login',
  register: '/register',
  dashboard: '/',
  transactions: '/transactions',
  transactionDetails: (id = ':id') => `/transactions/${id}`,
  invoices: '/invoices',
  createInvoice: '/invoices/new',
  invoiceDetails: (id = ':id') => `/invoices/${id}`,
  reports: '/reports',
  settings: '/settings',
} as const;
