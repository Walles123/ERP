import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
  ManyToOne, JoinColumn, Index, OneToMany
} from 'typeorm';
import { Company } from './company.entity';
import { Customer } from './customer.entity';

export type SalesOrderStatus = 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'CONFIRMED' | 'SHIPPED' | 'INVOICED' | 'CANCELLED';

@Entity('sales_orders')
@Index(['companyId', 'orderNo'], { unique: true })
export class SalesOrder {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @ManyToOne(() => Company, c => c.salesOrders)
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ length: 50, name: 'order_no' })
  orderNo: string;

  @Column({ name: 'customer_id' })
  customerId: string;

  @ManyToOne(() => Customer, c => c.salesOrders)
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column({ type: 'date', name: 'order_date' })
  orderDate: string;

  @Column({ type: 'date', nullable: true, name: 'requested_delivery_date' })
  requestedDeliveryDate: string;

  @Column({ type: 'varchar', length: 20, default: 'DRAFT' })
  status: SalesOrderStatus;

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

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'discount_amount' })
  discountAmount: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ default: false, name: 'is_approved' })
  isApproved: boolean;

  @Column({ nullable: true, name: 'approved_by' })
  approvedBy: string;

  @Column({ nullable: true, name: 'approved_at' })
  approvedAt: Date;

  @Column({ nullable: true, name: 'created_by' })
  createdBy: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany('SalesOrderLine', 'salesOrder', { cascade: true })
  lines: any[];
}
