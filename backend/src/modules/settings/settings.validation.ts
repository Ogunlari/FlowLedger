import { z } from 'zod';

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80).optional(),
  email: z.string().trim().toLowerCase().email('A valid email is required').optional(),
});

export const updateBusinessSchema = z.object({
  businessName: z.string().trim().max(120).optional().nullable(),
});

export const updatePreferencesSchema = z.object({
  currency: z
    .string()
    .trim()
    .length(3, 'Currency must be a 3-letter ISO code')
    .transform((value) => value.toUpperCase())
    .optional(),
  timezone: z.string().trim().min(1).max(60).optional(),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(8, 'New password must be at least 8 characters').max(128),
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: 'New password must be different from the current password',
    path: ['newPassword'],
  });

export type UpdateProfileBody = z.infer<typeof updateProfileSchema>;
export type UpdateBusinessBody = z.infer<typeof updateBusinessSchema>;
export type UpdatePreferencesBody = z.infer<typeof updatePreferencesSchema>;
export type ChangePasswordBody = z.infer<typeof changePasswordSchema>;
