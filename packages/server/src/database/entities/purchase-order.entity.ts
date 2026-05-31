import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
  ManyToOne, JoinColumn, Index, OneToMany
} from 'typeorm';
import { Company } from './company.entity';
import { Vendor } from './vendor.entity';

export type PurchaseOrderStatus = 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'SENT' | 'PARTIALLY_RECEIVED' | 'RECEIVED' | 'INVOICED' | 'CANCELLED';

@Entity('purchase_orders')
@Index(['companyId', 'orderNo'], { unique: true })
export class PurchaseOrder {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @ManyToOne(() => Company, c => c.purchaseOrders)
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ length: 50, name: 'order_no' })
  orderNo: string;

  @Column({ name: 'vendor_id' })
  vendorId: string;

  @ManyToOne(() => Vendor, v => v.purchaseOrders)
  @JoinColumn({ name: 'vendor_id' })
  vendor: Vendor;

  @Column({ type: 'date', name: 'order_date' })
  orderDate: string;

  @Column({ type: 'date', nullable: true, name: 'expected_delivery_date' })
  expectedDeliveryDate: string;

  @Column({ type: 'varchar', length: 20, default: 'DRAFT' })
  status: PurchaseOrderStatus;

  @Column({ length: 20, name: 'payment_terms_code' })
  paymentTermsCode: string;

  @Column({ length: 3, default: 'DKK' })
  currencyCode: string;

  @Column({ type: 'decimal', precision: 12, scale: 6, default: 1, name: 'exchange_rate' })
  exchangeRate: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'net_amount' })
  netAmount: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'vat_amount' })
  vatAmount: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'gross_amount' })
  grossAmount: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany('PurchaseOrderLine', 'purchaseOrder', { cascade: true })
  lines: any[];
}
