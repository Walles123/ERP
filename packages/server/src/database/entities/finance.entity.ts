import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  ManyToOne, JoinColumn, Index, OneToMany
} from 'typeorm';
import { Company } from './company.entity';

// ============================================================
// FINANCE MODULE ENTITIES
// ============================================================

@Entity('chart_of_accounts')
@Index(['companyId', 'accountNo'], { unique: true })
export class ChartOfAccount {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @ManyToOne(() => Company, c => c.chartOfAccounts)
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ length: 20, name: 'account_no' })
  accountNo: string;

  @Column({ length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 20, name: 'account_type' })
  accountType: string;  // ASSET, LIABILITY, EQUITY, REVENUE, EXPENSE

  @Column({ default: false, name: 'is_blocked' })
  isBlocked: boolean;

  @Column({ nullable: true, name: 'parent_id' })
  parentId: string;

  @Column({ length: 20, nullable: true, name: 'vat_code' })
  vatCode: string;

  @Column({ default: 0, name: 'sort_order' })
  sortOrder: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamp', name: 'updated_at', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}

@Entity('fiscal_years')
export class FiscalYear {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @Column({ length: 10 })
  name: string;

  @Column({ type: 'date', name: 'from_date' })
  fromDate: string;

  @Column({ type: 'date', name: 'to_date' })
  toDate: string;

  @Column({ default: false, name: 'is_closed' })
  isClosed: boolean;
}

@Entity('fiscal_periods')
@Index(['fiscalYearId', 'periodNo'], { unique: true })
export class FiscalPeriod {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'fiscal_year_id' })
  fiscalYearId: string;

  @Column()
  periodNo: number;

  @Column({ type: 'date', name: 'from_date' })
  fromDate: string;

  @Column({ type: 'date', name: 'to_date' })
  toDate: string;

  @Column({ default: false, name: 'is_closed' })
  isClosed: boolean;
}

@Entity('journal_entry_types')
export class JournalEntryType {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  code: string;

  @Column({ length: 255 })
  name: string;
}

// ============================================================
// IMMUTABLE: Ingen UPDATE eller DELETE på journal_entries
// ============================================================
@Entity('journal_entries')
@Index(['companyId', 'entryNo'], { unique: true })
@Index(['companyId', 'postingDate'])
export class JournalEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @ManyToOne(() => Company, c => c.journalEntries)
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ type: 'bigint', name: 'entry_no' })
  entryNo: number;

  @Column({ name: 'journal_type_id' })
  journalTypeId: string;

  @Column({ type: 'date', name: 'posting_date' })
  postingDate: string;

  @Column({ type: 'date', nullable: true, name: 'document_date' })
  documentDate: string;

  @Column({ length: 100, default: 'MANUAL' })
  source: string;

  @Column({ nullable: true, name: 'source_id' })
  sourceId: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ default: false, name: 'is_reversed' })
  isReversed: boolean;

  @Column({ nullable: true, name: 'reversed_entry_id' })
  reversedEntryId: string;

  @Column({ name: 'posted_by' })
  postedBy: string;

  @CreateDateColumn({ name: 'posted_at' })
  postedAt: Date;

  @OneToMany(() => JournalLine, jl => jl.journalEntry, { cascade: true })
  lines: JournalLine[];
}

@Entity('journal_lines')
export class JournalLine {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'journal_entry_id' })
  journalEntryId: string;

  @ManyToOne(() => JournalEntry, je => je.lines)
  @JoinColumn({ name: 'journal_entry_id' })
  journalEntry: JournalEntry;

  @Column({ name: 'line_no' })
  lineNo: number;

  @Column({ name: 'account_id' })
  accountId: string;

  @ManyToOne(() => ChartOfAccount)
  @JoinColumn({ name: 'account_id' })
  account: ChartOfAccount;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'debit_amount' })
  debitAmount: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'credit_amount' })
  creditAmount: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, nullable: true, name: 'currency_amount' })
  currencyAmount: number;

  @Column({ length: 3, nullable: true, name: 'currency_code' })
  currencyCode: string;

  @Column({ type: 'decimal', precision: 19, scale: 4, nullable: true, name: 'vat_amount' })
  vatAmount: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, nullable: true, name: 'vat_base_amount' })
  vatBaseAmount: number;

  @Column({ nullable: true, name: 'customer_id' })
  customerId: string;

  @Column({ nullable: true, name: 'vendor_id' })
  vendorId: string;

  @Column({ nullable: true, name: 'item_id' })
  itemId: string;

  @Column({ length: 50, nullable: true, name: 'cost_center' })
  costCenter: string;
}

// Customer/Vendor transactions (aged balances, open items)
@Entity('customer_transactions')
@Index(['customerId', 'dueDate'])
export class CustomerTransaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @Column({ name: 'customer_id' })
  customerId: string;

  @Column({ length: 20 })
  type: string;  // INVOICE, PAYMENT, CREDIT_NOTE, DUNNING_FEE

  @Column({ length: 50, name: 'document_no' })
  documentNo: string;

  @Column({ type: 'decimal', precision: 19, scale: 4 })
  amount: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'remaining_amount' })
  remainingAmount: number;

  @Column({ type: 'date', name: 'due_date' })
  dueDate: string;

  @Column({ type: 'date', name: 'posting_date' })
  postingDate: string;

  @Column({ length: 3, default: 'DKK' })
  currencyCode: string;

  @Column({ type: 'date', nullable: true, name: 'paid_at' })
  paidAt: string;

  @Column({ nullable: true, name: 'journal_entry_id' })
  journalEntryId: string;
}

@Entity('vendor_transactions')
@Index(['vendorId', 'dueDate'])
export class VendorTransaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @Column({ name: 'vendor_id' })
  vendorId: string;

  @Column({ length: 20 })
  type: string;

  @Column({ length: 50, name: 'document_no' })
  documentNo: string;

  @Column({ type: 'decimal', precision: 19, scale: 4 })
  amount: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'remaining_amount' })
  remainingAmount: number;

  @Column({ type: 'date', name: 'due_date' })
  dueDate: string;

  @Column({ type: 'date', name: 'posting_date' })
  postingDate: string;

  @Column({ length: 3, default: 'DKK' })
  currencyCode: string;

  @Column({ type: 'date', nullable: true, name: 'paid_at' })
  paidAt: string;

  @Column({ nullable: true, name: 'journal_entry_id' })
  journalEntryId: string;
}

// Bank reconciliation
@Entity('bank_reconciliations')
export class BankReconciliation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @Column({ name: 'bank_account_id' })
  bankAccountId: string;

  @Column({ type: 'date', name: 'statement_date' })
  statementDate: string;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'ending_balance' })
  endingBalance: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0 })
  difference: number;

  @Column({ length: 20, default: 'OPEN' })
  status: string;
}

// Audit log
@Entity('audit_logs')
@Index(['companyId', 'entityType', 'entityId'])
@Index(['occurredAt'])
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @Column({ nullable: true, name: 'user_id' })
  userId: string;

  @Column({ length: 50 })
  action: string;

  @Column({ length: 100, name: 'entity_type' })
  entityType: string;

  @Column({ name: 'entity_id' })
  entityId: string;

  @Column({ type: 'jsonb', nullable: true })
  changes: Record<string, unknown>;

  @Column({ type: 'inet', nullable: true, name: 'ip_address' })
  ipAddress: string;

  @Column({ type: 'timestamp', name: 'occurred_at', default: () => 'CURRENT_TIMESTAMP' })
  occurredAt: Date;
}
