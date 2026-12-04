import { Prisma, User } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { prisma } from '../../config/database';
import { env } from '../../config/env';
import { AppError } from '../../utils/AppError';
import { AuthResult, LoginInput, PublicUser, RegisterInput } from './auth.types';

const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  businessName: true,
  currency: true,
  timezone: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

const signToken = (user: Pick<User, 'id' | 'email' | 'role'>): string =>
  jwt.sign({ sub: user.id, email: user.email, role: user.role }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  });

export const register = async (input: RegisterInput): Promise<AuthResult> => {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });

  if (existing) {
    throw AppError.conflict('An account with this email already exists');
  }

  const hashedPassword = await bcrypt.hash(input.password, 10);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      password: hashedPassword,
    },
    select: publicUserSelect,
  });

  return { user, token: signToken(user) };
};

export const login = async (input: LoginInput): Promise<AuthResult> => {
  const user = await prisma.user.findUnique({ where: { email: input.email } });

  if (!user) {
    throw AppError.unauthorized('Invalid email or password');
  }

  const passwordMatches = await bcrypt.compare(input.password, user.password);

  if (!passwordMatches) {
    throw AppError.unauthorized('Invalid email or password');
  }

  const { password: _password, ...publicUser } = user;

  return { user: publicUser, token: signToken(user) };
};

export const getCurrentUser = async (userId: string): Promise<PublicUser> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: publicUserSelect,
  });

  if (!user) {
    throw AppError.notFound('User not found');
  }

  return user;
};
