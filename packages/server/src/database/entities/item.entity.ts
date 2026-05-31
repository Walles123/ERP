import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
  ManyToOne, JoinColumn, Index, OneToMany
} from 'typeorm';

export type CostMethod = 'FIFO' | 'LIFO' | 'AVERAGE';

@Entity('items')
@Index(['companyId', 'itemNo'], { unique: true })
export class Item {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @Column({ length: 50, name: 'item_no' })
  itemNo: string;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 255, nullable: true, name: 'name2' })
  name2: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ length: 20, nullable: true })
  ean: string;

  @Column({ length: 10, default: 'STK', name: 'unit_of_measure' })
  unitOfMeasure: string;

  @Column({ type: 'varchar', length: 10, default: 'AVERAGE', name: 'cost_method' })
  costMethod: CostMethod;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'unit_cost' })
  unitCost: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'sales_price' })
  salesPrice: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'sales_price_incl_vat' })
  salesPriceInclVat: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 25, name: 'vat_percent' })
  vatPercent: number;

  @Column({ default: true, name: 'is_purchased' })
  isPurchased: boolean;

  @Column({ default: true, name: 'is_sold' })
  isSold: boolean;

  @Column({ default: true, name: 'is_inventory' })
  isInventory: boolean;

  @Column({ length: 500, nullable: true, name: 'image_url' })
  imageUrl: string;

  @Column({ default: false, name: 'is_deleted' })
  isDeleted: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany('Inventory', 'item')
  inventory: any[];

  @OneToMany('SalesOrderLine', 'item')
  salesOrderLines: any[];

  @OneToMany('PurchaseOrderLine', 'item')
  purchaseOrderLines: any[];
}

@Entity('item_variants')
export class ItemVariant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'item_id' })
  itemId: string;

  @Column({ length: 50, name: 'variant_code' })
  variantCode: string;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 20, nullable: true })
  ean: string;

  @Column({ type: 'decimal', precision: 19, scale: 4, nullable: true, name: 'unit_cost' })
  unitCost: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, nullable: true, name: 'sales_price' })
  salesPrice: number;
}
