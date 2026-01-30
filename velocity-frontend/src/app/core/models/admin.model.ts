// Admin user model (matches backend AdminDto)
export interface Admin {
  adminId: number;
  username: string;
  fullName?: string;
  role: string;  // Backend returns string, not enum
  lastLoginAt?: Date;
}

export enum AdminRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  STAFF = 'STAFF'
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
  refreshToken?: string;
  admin?: Admin;
}

export interface TokenPayload {
  sub: string;
  email: string;
  role: AdminRole;
  exp: number;
  iat: number;
}

