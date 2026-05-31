import { BaseEntity, SoftDeletable, Auditable, Address, ContactInfo, CurrencyCode } from './common.types';

export interface Company extends BaseEntity {
  name: string;
  legalName?: string;
  taxId: string;       // CVR
  vatNumber?: string;  // EU VAT
  address: Address;
  contact: ContactInfo;
  currencyCode: CurrencyCode;
  fiscalYearStart: string;  // "2026-01-01"
  baseLanguage: string;
  isActive: boolean;
}

export interface CreateCompanyRequest {
  name: string;
  legalName?: string;
  taxId: string;
  vatNumber?: string;
  address: Address;
  contact?: ContactInfo;
  currencyCode?: CurrencyCode;
  baseLanguage?: string;
}

export interface UpdateCompanyRequest {
  name?: string;
  legalName?: string;
  address?: Address;
  contact?: ContactInfo;
  currencyCode?: CurrencyCode;
  isActive?: boolean;
}
