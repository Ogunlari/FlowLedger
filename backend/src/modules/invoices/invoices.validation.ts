import { InvoiceStatus } from '@prisma/client';
import { z } from 'zod';

export const invoiceItemSchema = z.object({
  description: z.string().trim().min(1, 'Item description is required').max(200),
  quantity: z.coerce.number().int().min(1).max(100000),
  unitPrice: z.coerce.number().min(0).max(999999999),
});

export const invoiceQuerySchema = z.object({
  status: z.nativeEnum(InvoiceStatus).optional(),
  search: z.string().trim().max(120).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const createInvoiceSchema = z.object({
  number: z.string().trim().min(1).max(40).optional(),
  clientName: z.string().trim().min(1, 'Client name is required').max(120),
  clientEmail: z
    .union([z.string().trim().email(), z.literal('')])
    .optional()
    .nullable(),
  status: z.nativeEnum(InvoiceStatus).optional(),
  issueDate: z.coerce.date().optional(),
  dueDate: z.coerce.date(),
  notes: z.string().trim().max(1000).optional().nullable(),
  items: z.array(invoiceItemSchema).min(1, 'At least one line item is required'),
});

export const updateInvoiceSchema = createInvoiceSchema
  .extend({ items: z.array(invoiceItemSchema).min(1).optional() })
  .partial();

export const invoiceParamsSchema = z.object({
  id: z.string().min(1),
});

export type InvoiceQuery = z.infer<typeof invoiceQuerySchema>;
export type CreateInvoiceBody = z.infer<typeof createInvoiceSchema>;
export type UpdateInvoiceBody = z.infer<typeof updateInvoiceSchema>;
