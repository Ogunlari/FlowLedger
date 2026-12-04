import { TransactionType } from '@prisma/client';
import { z } from 'zod';

export const categoryQuerySchema = z.object({
  type: z.nativeEnum(TransactionType).optional(),
});

export const createCategorySchema = z.object({
  name: z.string().trim().min(1, 'Category name is required').max(60),
  type: z.nativeEnum(TransactionType),
  color: z
    .string()
    .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, 'Color must be a valid hex value')
    .optional(),
});

export const updateCategorySchema = createCategorySchema.partial();

export const categoryParamsSchema = z.object({
  id: z.string().min(1),
});

export type CategoryQuery = z.infer<typeof categoryQuerySchema>;
export type CreateCategoryBody = z.infer<typeof createCategorySchema>;
export type UpdateCategoryBody = z.infer<typeof updateCategorySchema>;
