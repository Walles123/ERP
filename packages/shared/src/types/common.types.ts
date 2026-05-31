// ============================================================
// CORE / COMMON TYPES
// ============================================================

export type UUID = string;

export interface BaseEntity {
  id: UUID;
  companyId: UUID;
  createdAt: string;  // ISO 8601
  updatedAt: string;
}

export interface SoftDeletable {
  isDeleted: boolean;
  deletedAt?: string;
  deletedBy?: UUID;
}

export interface Auditable {
  createdBy: UUID;
  updatedBy?: UUID;
}

export interface PaginatedRequest {
  page?: number;
  pageSize?: number;
  sort?: string;
  filter?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}

export interface ApiResponse<T> {
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiError {
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

export type CurrencyCode = 'DKK' | 'EUR' | 'USD' | 'GBP' | 'NOK' | 'SEK';

export type LanguageCode = 'da-DK' | 'en-US' | 'nb-NO' | 'sv-SE';

export type CountryCode = 'DK' | 'NO' | 'SE' | 'FI' | 'DE' | 'GB' | 'US';

export type Address = {
  addressLine1: string;
  addressLine2?: string;
  postalCode: string;
  city: string;
  countryCode: CountryCode;
};

export type ContactInfo = {
  phone?: string;
  email?: string;
  website?: string;
};
