import { BaseEntity, SoftDeletable, Address, ContactInfo, CurrencyCode, UUID } from './common.types';

export interface Vendor extends BaseEntity, SoftDeletable {
  vendorNo: string;
  name: string;
  address: Address;
  contact: ContactInfo;
  cvr?: string;
  vatNumber?: string;
  paymentTermsCode: string;
  currencyCode: CurrencyCode;
  blocked: boolean;
}

export interface VendorContact {
  id: UUID;
  vendorId: UUID;
  name: string;
  email?: string;
  phone?: string;
  title?: string;
  isPrimary: boolean;
}

export interface CreateVendorRequest {
  name: string;
  address: Address;
  contact?: ContactInfo;
  cvr?: string;
  vatNumber?: string;
  paymentTermsCode?: string;
  currencyCode?: CurrencyCode;
}

export interface VendorTransaction {
  id: UUID;
  vendorId: UUID;
  type: 'INVOICE' | 'PAYMENT' | 'CREDIT_NOTE';
  documentNo: string;
  amount: number;
  remainingAmount: number;
  dueDate: string;
  postingDate: string;
  currencyCode: CurrencyCode;
}
