import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
  ManyToOne, JoinColumn, Index, OneToMany
} from 'typeorm';
import { Company } from './company.entity';
import { PurchaseOrder } from './purchase-order.entity';
import { VendorContact } from './vendor-contact.entity';

@Entity('vendors')
@Index(['companyId', 'vendorNo'], { unique: true })
export class Vendor {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @ManyToOne(() => Company, c => c.vendors)
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ length: 50, name: 'vendor_no' })
  vendorNo: string;

  @Column({ length: 255 })
  name: string;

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

  @Column({ length: 20, default: '30D', name: 'payment_terms_code' })
  paymentTermsCode: string;

  @Column({ length: 3, default: 'DKK' })
  currencyCode: string;

  @Column({ default: false })
  blocked: boolean;

  @Column({ default: false, name: 'is_deleted' })
  isDeleted: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => VendorContact, vc => vc.vendor)
  contacts: VendorContact[];

  @OneToMany(() => PurchaseOrder, po => po.vendor)
  purchaseOrders: PurchaseOrder[];
}
