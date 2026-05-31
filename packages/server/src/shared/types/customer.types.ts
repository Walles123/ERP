import { BaseEntity, SoftDeletable, Address, ContactInfo, CurrencyCode, UUID } from './common.types';

export interface Customer extends BaseEntity, SoftDeletable {
  customerNo: string;
  name: string;
  name2?: string;
  address: Address;
  contact: ContactInfo;
  cvr?: string;
  vatNumber?: string;
  creditLimit: number;
  creditUsed: number;
  paymentTermsCode: string;
  currencyCode: CurrencyCode;
  priceGroupId?: UUID;
  discountPercent: number;
  blocked: boolean;
  blockedReason?: string;
}

export interface CustomerContact {
  id: UUID;
  customerId: UUID;
  name: string;
  email?: string;
  phone?: string;
  title?: string;
  isPrimary: boolean;
}

export interface CreateCustomerRequest {
  name: string;
  name2?: string;
  address: Address;
  contact?: ContactInfo;
  cvr?: string;
  vatNumber?: string;
  creditLimit?: number;
  paymentTermsCode?: string;
  currencyCode?: CurrencyCode;
  priceGroupId?: UUID;
  discountPercent?: number;
}

export interface UpdateCustomerRequest {
  name?: string;
  name2?: string;
  address?: Address;
  contact?: ContactInfo;
  cvr?: string;
  vatNumber?: string;
  creditLimit?: number;
  paymentTermsCode?: string;
  currencyCode?: CurrencyCode;
  priceGroupId?: UUID;
  discountPercent?: number;
  blocked?: boolean;
  blockedReason?: string;
}

export interface CustomerTransaction {
  id: UUID;
  customerId: UUID;
  type: 'INVOICE' | 'PAYMENT' | 'CREDIT_NOTE' | 'DUNNING_FEE';
  documentNo: string;
  amount: number;
  remainingAmount: number;
  dueDate: string;
  postingDate: string;
  currencyCode: CurrencyCode;
  description?: string;
}

export interface AgedBalance {
  period: 'CURRENT' | '30_DAYS' | '60_DAYS' | '90_DAYS' | '120_PLUS';
  amount: number;
  count: number;
}
