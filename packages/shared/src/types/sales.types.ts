import { BaseEntity, UUID, CurrencyCode, Address } from './common.types';

export type SalesOrderStatus = 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'CONFIRMED' | 'SHIPPED' | 'INVOICED' | 'CANCELLED';

export interface SalesOrder extends BaseEntity {
  orderNo: string;
  customerId: UUID;
  orderDate: string;
  requestedDeliveryDate?: string;
  status: SalesOrderStatus;
  paymentTermsCode: string;
  currencyCode: CurrencyCode;
  exchangeRate: number;
  netAmount: number;
  vatAmount: number;
  grossAmount: number;
  discountAmount: number;
  description?: string;
  shipToAddress?: Address;
  lines: SalesOrderLine[];
}

export interface SalesOrderLine {
  id: UUID;
  salesOrderId: UUID;
  lineNo: number;
  itemId: UUID;
  description?: string;
  quantity: number;
  unitOfMeasure: string;
  unitPrice: number;
  discountPercent: number;
  discountAmount: number;
  netAmount: number;
  vatPercent: number;
  vatAmount: number;
  grossAmount: number;
  deliveredQuantity: number;
  invoicedQuantity: number;
}

export interface CreateSalesOrderRequest {
  customerId: UUID;
  orderDate?: string;
  requestedDeliveryDate?: string;
  paymentTermsCode?: string;
  currencyCode?: CurrencyCode;
  description?: string;
  shipToAddress?: Address;
  lines: CreateSalesOrderLineRequest[];
}

export interface CreateSalesOrderLineRequest {
  itemId: UUID;
  quantity: number;
  unitPrice?: number;      // null = brug standardpris
  discountPercent?: number;
  description?: string;
}

export interface SalesQuote extends BaseEntity {
  quoteNo: string;
  customerId: UUID;
  validUntil: string;
  status: 'DRAFT' | 'SENT' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';
  lines: SalesOrderLine[];
  netAmount: number;
  vatAmount: number;
  grossAmount: number;
}

export interface CreateSalesQuoteRequest {
  customerId: UUID;
  validUntil: string;
  lines: CreateSalesOrderLineRequest[];
}

export interface Invoice extends BaseEntity {
  invoiceNo: string;
  customerId: UUID;
  salesOrderId?: UUID;
  invoiceDate: string;
  dueDate: string;
  paymentTermsCode: string;
  currencyCode: CurrencyCode;
  netAmount: number;
  vatAmount: number;
  grossAmount: number;
  remainingAmount: number;
  status: 'OPEN' | 'PAID' | 'OVERDUE' | 'CREDITED' | 'CANCELLED';
  journalEntryId?: UUID;
  lines: InvoiceLine[];
}

export interface InvoiceLine {
  id: UUID;
  invoiceId: UUID;
  lineNo: number;
  itemId?: UUID;
  description: string;
  quantity: number;
  unitPrice: number;
  discountPercent: number;
  netAmount: number;
  vatPercent: number;
  vatAmount: number;
  grossAmount: number;
}

export interface CreditNote extends BaseEntity {
  creditNoteNo: string;
  invoiceId: UUID;
  reason: string;
  lines: InvoiceLine[];
  netAmount: number;
  vatAmount: number;
  grossAmount: number;
}

export interface Dunning {
  id: UUID;
  customerId: UUID;
  invoiceId: UUID;
  dunningLevel: number;
  fee: number;
  interestAmount: number;
  sentAt: string;
}
