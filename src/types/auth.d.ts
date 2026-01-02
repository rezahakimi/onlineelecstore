// lib/auth/types.ts
export type AuthMethod = 'token' | 'cookie';

export interface CustomJWTPayload {
  userId: string;
  email: string;
  name?: string;
  role: string;
  permissions: string[];
  department?: string;
  isActive: boolean;
  method: AuthMethod;
  iat?: number;
  exp?: number;
}

export interface SessionCreateInput {
  userId: string;
  ipAddress?: string;
  userAgent?: string;
}