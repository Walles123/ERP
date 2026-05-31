import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
  OneToMany, Index
} from 'typeorm';
import { User } from './user.entity';
import { Customer } from './customer.entity';
import { Vendor } from './vendor.entity';
import { Item } from './item.entity';
import { SalesOrder } from './sales-order.entity';
import { PurchaseOrder } from './purchase-order.entity';

@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 255, nullable: true })
  legalName: string;

  @Column({ length: 50, name: 'tax_id' })
  taxId: string;

  @Column({ length: 50, nullable: true, name: 'vat_number' })
  vatNumber: string;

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

  @Column({ length: 3, default: 'DKK' })
  currencyCode: string;

  @Column({ type: 'date', name: 'fiscal_year_start' })
  fiscalYearStart: string;

  @Column({ length: 10, default: 'da-DK' })
  baseLanguage: string;

  @Column({ default: true, name: 'is_active' })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => User, user => user.company)
  users: User[];

  @OneToMany(() => Customer, c => c.company)
  customers: Customer[];

  @OneToMany(() => Vendor, v => v.company)
  vendors: Vendor[];

  @OneToMany('Item', 'company')
  items: any[];

  @OneToMany(() => SalesOrder, so => so.company)
  salesOrders: SalesOrder[];

  @OneToMany(() => PurchaseOrder, po => po.company)
  purchaseOrders: PurchaseOrder[];

  @OneToMany('JournalEntry', 'company')
  journalEntries: any[];

  @OneToMany('ChartOfAccount', 'company')
  chartOfAccounts: any[];
}
