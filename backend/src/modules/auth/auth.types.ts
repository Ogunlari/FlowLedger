import { Role } from '@prisma/client';

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  businessName: string | null;
  currency: string;
  timezone: string;
  createdAt: Date;
}

export interface AuthResult {
  user: PublicUser;
  token: string;
}
