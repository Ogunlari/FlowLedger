import type { Role } from '@/types';

export interface SettingsData {
  profile: {
    id: string;
    name: string;
    email: string;
    role: Role;
    createdAt: string;
  };
  business: {
    businessName: string | null;
  };
  preferences: {
    currency: string;
    timezone: string;
  };
}

export interface ProfileInput {
  name?: string;
  email?: string;
}

export interface BusinessInput {
  businessName?: string | null;
}

export interface PreferencesInput {
  currency?: string;
  timezone?: string;
}

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}
