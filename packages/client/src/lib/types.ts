export interface ApiResponse<T> {
  data: T;
  meta?: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}

export interface ApiError {
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

export interface PaginatedRequest {
  page?: number;
  pageSize?: number;
  sort?: string;
  filter?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: UserDto;
}

export interface UserDto {
  id: string;
  email: string;
  name: string;
  companyId: string;
  roles: string[];
  permissions: string[];
  language: string;
}

export interface Customer {
  id: string;
  companyId: string;
  customerNo: string;
  name: string;
  name2?: string;
  addressLine1: string;
  addressLine2?: string;
  postalCode: string;
  city: string;
  countryCode: string;
  phone?: string;
  email?: string;
  cvr?: string;
  vatNumber?: string;
  creditLimit: number;
  creditUsed: number;
  paymentTermsCode: string;
  currencyCode: string;
  discountPercent: number;
  blocked: boolean;
  blockedReason?: string;
  contacts?: CustomerContact[];
  createdAt: string;
  updatedAt: string;
}

export interface CustomerContact {
  id: string;
  customerId: string;
  name: string;
  email?: string;
  phone?: string;
  title?: string;
  isPrimary: boolean;
}

export interface Vendor {
  id: string;
  companyId: string;
  vendorNo: string;
  name: string;
  addressLine1: string;
  addressLine2?: string;
  postalCode: string;
  city: string;
  countryCode: string;
  phone?: string;
  email?: string;
  cvr?: string;
  paymentTermsCode: string;
  currencyCode: string;
  blocked: boolean;
  contacts?: VendorContact[];
  createdAt: string;
  updatedAt: string;
}

export interface VendorContact {
  id: string;
  vendorId: string;
  name: string;
  email?: string;
  phone?: string;
  title?: string;
  isPrimary: boolean;
}

export interface Item {
  id: string;
  companyId: string;
  itemNo: string;
  name: string;
  name2?: string;
  description?: string;
  ean?: string;
  unitOfMeasure: string;
  costMethod: 'FIFO' | 'LIFO' | 'AVERAGE';
  unitCost: number;
  salesPrice: number;
  salesPriceInclVat: number;
  vatPercent: number;
  isPurchased: boolean;
  isSold: boolean;
  isInventory: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SalesOrder {
  id: string;
  companyId: string;
  orderNo: string;
  customerId: string;
  orderDate: string;
  requestedDeliveryDate?: string;
  status: string;
  paymentTermsCode: string;
  currencyCode: string;
  netAmount: number;
  vatAmount: number;
  grossAmount: number;
  discountAmount: number;
  description?: string;
  customer?: Customer;
  lines: SalesOrderLine[];
  createdAt: string;
  updatedAt: string;
}

export interface SalesOrderLine {
  id: string;
  salesOrderId: string;
  lineNo: number;
  itemId: string;
  description?: string;
  quantity: number;
  unitOfMeasure: string;
  unitPrice: number;
  discountPercent: number;
  netAmount: number;
  vatPercent: number;
  vatAmount: number;
  grossAmount: number;
  deliveredQuantity: number;
  invoicedQuantity: number;
}

export interface PurchaseOrder {
  id: string;
  companyId: string;
  orderNo: string;
  vendorId: string;
  orderDate: string;
  expectedDeliveryDate?: string;
  status: string;
  paymentTermsCode: string;
  currencyCode: string;
  netAmount: number;
  vatAmount: number;
  grossAmount: number;
  description?: string;
  lines: PurchaseOrderLine[];
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseOrderLine {
  id: string;
  purchaseOrderId: string;
  lineNo: number;
  itemId: string;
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

export interface ChartOfAccount {
  id: string;
  accountNo: string;
  name: string;
  accountType: string;
  balance: number;
  isBlocked: boolean;
}

export interface JournalEntry {
  id: string;
  entryNo: number;
  postingDate: string;
  description?: string;
  source: string;
  lines: JournalLine[];
  postedBy: string;
  postedAt: string;
}

export interface JournalLine {
  id: string;
  lineNo: number;
  accountId: string;
  description?: string;
  debitAmount: number;
  creditAmount: number;
}

export interface Inventory {
  id: string;
  itemId: string;
  locationId: string;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  unitCost: number;
}
