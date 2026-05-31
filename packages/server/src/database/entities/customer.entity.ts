import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
  ManyToOne, JoinColumn, Index, OneToMany
} from 'typeorm';
import { Company } from './company.entity';
import { SalesOrder } from './sales-order.entity';
import { CustomerContact } from './customer-contact.entity';

@Entity('customers')
@Index(['companyId', 'customerNo'], { unique: true })
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @ManyToOne(() => Company, c => c.customers)
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ length: 50, name: 'customer_no' })
  customerNo: string;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 255, nullable: true, name: 'name2' })
  name2: string;

  @Column({ length: 255 })
  addressLine1: string;

  @Column({ length: 255, nullable: true })
  addressLine2: string;

  @Column({ length: 20 })
  postalCode: string;

  @Column({ length: 100 })
  city: string;

  @Column({ length: 2, default: 'DK' })
  countryCode: string;

  @Column({ length: 50, nullable: true })
  phone: string;

  @Column({ length: 255, nullable: true })
  email: string;

  @Column({ length: 20, nullable: true })
  cvr: string;

  @Column({ length: 50, nullable: true, name: 'vat_number' })
  vatNumber: string;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'credit_limit' })
  creditLimit: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'credit_used' })
  creditUsed: number;

  @Column({ length: 20, default: '30D', name: 'payment_terms_code' })
  paymentTermsCode: string;

  @Column({ length: 3, default: 'DKK' })
  currencyCode: string;

  @Column({ nullable: true, name: 'price_group_id' })
  priceGroupId: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0, name: 'discount_percent' })
  discountPercent: number;

  @Column({ default: false })
  blocked: boolean;

  @Column({ type: 'text', nullable: true, name: 'blocked_reason' })
  blockedReason: string;

  @Column({ default: false, name: 'is_deleted' })
  isDeleted: boolean;

  @Column({ nullable: true, name: 'deleted_at' })
  deletedAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => CustomerContact, cc => cc.customer)
  contacts: CustomerContact[];

  @OneToMany(() => SalesOrder, so => so.customer)
  salesOrders: SalesOrder[];
}
