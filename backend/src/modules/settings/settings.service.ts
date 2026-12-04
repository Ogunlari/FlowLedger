import bcrypt from 'bcryptjs';
import { prisma } from '../../config/database';
import { AppError } from '../../utils/AppError';
import {
  ChangePasswordBody,
  UpdateBusinessBody,
  UpdatePreferencesBody,
  UpdateProfileBody,
} from './settings.validation';

export interface SettingsData {
  profile: {
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: Date;
  };
  business: {
    businessName: string | null;
  };
  preferences: {
    currency: string;
    timezone: string;
  };
}

export const getSettings = async (userId: string): Promise<SettingsData> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      businessName: true,
      currency: true,
      timezone: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw AppError.notFound('User not found');
  }

  return {
    profile: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    },
    business: { businessName: user.businessName },
    preferences: { currency: user.currency, timezone: user.timezone },
  };
};

export const updateProfile = async (
  userId: string,
  input: UpdateProfileBody,
): Promise<SettingsData['profile']> => {
  if (input.email) {
    const existing = await prisma.user.findFirst({
      where: { email: input.email, NOT: { id: userId } },
      select: { id: true },
    });

    if (existing) {
      throw AppError.conflict('This email is already in use');
    }
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.email !== undefined ? { email: input.email } : {}),
    },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  return user;
};

export const updateBusiness = async (
  userId: string,
  input: UpdateBusinessBody,
): Promise<SettingsData['business']> => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { businessName: input.businessName ?? null },
    select: { businessName: true },
  });

  return user;
};

export const updatePreferences = async (
  userId: string,
  input: UpdatePreferencesBody,
): Promise<SettingsData['preferences']> => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      ...(input.currency !== undefined ? { currency: input.currency } : {}),
      ...(input.timezone !== undefined ? { timezone: input.timezone } : {}),
    },
    select: { currency: true, timezone: true },
  });

  return user;
};

export const changePassword = async (
  userId: string,
  input: ChangePasswordBody,
): Promise<void> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { password: true },
  });

  if (!user) {
    throw AppError.notFound('User not found');
  }

  const matches = await bcrypt.compare(input.currentPassword, user.password);

  if (!matches) {
    throw AppError.badRequest('Current password is incorrect');
  }

  const hashedPassword = await bcrypt.hash(input.newPassword, 10);

  await prisma.user.update({
    where: { id: userId },
    data: { password: hashedPassword },
  });
};
