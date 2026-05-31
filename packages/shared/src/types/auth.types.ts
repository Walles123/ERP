import { UUID } from './common.types';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: UserDto;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface OAuthRequest {
  code: string;
  provider: 'microsoft' | 'google';
  redirectUri: string;
}

export interface UserDto {
  id: UUID;
  email: string;
  name: string;
  companyId: UUID;
  roles: string[];
  permissions: string[];
  language: string;
}

export interface User extends UserDto {
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserRequest {
  email: string;
  name: string;
  password: string;
  roleIds: UUID[];
  language?: string;
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
  isActive?: boolean;
  roleIds?: UUID[];
  language?: string;
}

export interface Role {
  id: UUID;
  companyId: UUID;
  name: string;
  description?: string;
  isSystem: boolean;
  permissions: Permission[];
  createdAt: string;
}

export interface CreateRoleRequest {
  name: string;
  description?: string;
  permissionIds: UUID[];
}

export interface Permission {
  id: UUID;
  code: string;
  name: string;
  group: string;
  description?: string;
}

export const DEFAULT_ROLES = {
  ADMINISTRATOR: 'Administrator',
  ACCOUNTING: 'Regnskab',
  SALES: 'Salg',
  INVENTORY: 'Lager',
  PURCHASE: 'Indkøb',
  MANAGEMENT: 'Ledelse',
} as const;
