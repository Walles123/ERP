import { BaseEntity, UUID } from './common.types';

export type AccountType = 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';

export interface ChartOfAccount extends BaseEntity {
  accountNo: string;
  name: string;
  accountType: AccountType;
  isBlocked: boolean;
  parentId?: UUID;
  vatCode?: string;
  sortOrder: number;
  balance: number;  // beregnet saldo
}

export interface FiscalYear extends BaseEntity {
  name: string;           // "2026"
  fromDate: string;
  toDate: string;
  isClosed: boolean;
  periods: FiscalPeriod[];
}

export interface FiscalPeriod {
  id: UUID;
  fiscalYearId: UUID;
  periodNo: number;  // 1-12 (eller 13)
  fromDate: string;
  toDate: string;
  isClosed: boolean;
}

export interface JournalEntry extends BaseEntity {
  entryNo: number;
  journalTypeId: UUID;
  postingDate: string;
  documentDate?: string;
  source: string;
  sourceId?: UUID;
  description?: string;
  isReversed: boolean;
  reversedEntryId?: UUID;
  postedBy: UUID;
  postedAt: string;
  lines: JournalLine[];
}

export interface JournalLine {
  id: UUID;
  journalEntryId: UUID;
  lineNo: number;
  accountId: UUID;
  description?: string;
  debitAmount: number;
  creditAmount: number;
  currencyAmount?: number;
  currencyCode?: string;
  vatAmount?: number;
  vatBaseAmount?: number;
  customerId?: UUID;
  vendorId?: UUID;
  itemId?: UUID;
  costCenter?: string;
}

export interface CreateJournalEntryRequest {
  postingDate: string;
  documentDate?: string;
  description?: string;
  lines: CreateJournalLineRequest[];
}

export interface CreateJournalLineRequest {
  accountId: UUID;
  description?: string;
  debitAmount?: number;
  creditAmount?: number;
  vatAmount?: number;
  vatBaseAmount?: number;
  customerId?: UUID;
  vendorId?: UUID;
  itemId?: UUID;
}

export interface TrialBalance {
  accountNo: string;
  accountName: string;
  accountType: AccountType;
  openingBalance: number;
  debitAmount: number;
  creditAmount: number;
  closingBalance: number;
}

export interface BankReconciliation {
  id: UUID;
  bankAccountId: UUID;
  statementDate: string;
  endingBalance: number;
  statementLines: BankStatementLine[];
  matchedTransactions: UUID[];
  difference: number;
  status: 'OPEN' | 'RECONCILED';
}

export interface BankStatementLine {
  date: string;
  description: string;
  amount: number;
  reference?: string;
}

export interface VatReport {
  period: string;
  salesVat: number;
  purchaseVat: number;
  euSalesVat: number;
  euPurchaseVat: number;
  netVatPayable: number;
}
