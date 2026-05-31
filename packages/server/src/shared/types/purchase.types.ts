import { BaseEntity, UUID, CurrencyCode } from './common.types';

export type PurchaseOrderStatus = 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'SENT' | 'PARTIALLY_RECEIVED' | 'RECEIVED' | 'INVOICED' | 'CANCELLED';

export interface PurchaseOrder extends BaseEntity {
  orderNo: string;
  vendorId: UUID;
  orderDate: string;
  expectedDeliveryDate?: string;
  status: PurchaseOrderStatus;
  paymentTermsCode: string;
  currencyCode: CurrencyCode;
  exchangeRate: number;
  netAmount: number;
  vatAmount: number;
  grossAmount: number;
  description?: string;
  lines: PurchaseOrderLine[];
}

export interface PurchaseOrderLine {
  id: UUID;
  purchaseOrderId: UUID;
  lineNo: number;
  itemId: UUID;
  description?: string;
  quantity: number;
  receivedQuantity: number;
  unitPrice: number;
  discountPercent: number;
  netAmount: number;
  vatPercent: number;
  vatAmount: number;
  grossAmount: number;
}

export interface CreatePurchaseOrderRequest {
  vendorId: UUID;
  orderDate?: string;
  expectedDeliveryDate?: string;
  paymentTermsCode?: string;
  currencyCode?: CurrencyCode;
  description?: string;
  lines: CreatePurchaseOrderLineRequest[];
}

export interface CreatePurchaseOrderLineRequest {
  itemId: UUID;
  quantity: number;
  unitPrice?: number;
  discountPercent?: number;
  description?: string;
}

export interface PurchaseReceipt {
  id: UUID;
  purchaseOrderId: UUID;
  receiptNo: string;
  receivedAt: string;
  lines: PurchaseReceiptLine[];
}

export interface PurchaseReceiptLine {
  itemId: UUID;
  quantity: number;
  unitCost: number;
}

export interface VendorInvoice extends BaseEntity {
  invoiceNo: string;
  vendorId: UUID;
  purchaseOrderId?: UUID;
  invoiceDate: string;
  dueDate: string;
  amount: number;
  remainingAmount: number;
  status: 'OPEN' | 'PAID' | 'CREDITED' | 'CANCELLED';
  journalEntryId?: UUID;
}
