import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
  ManyToOne, JoinColumn, Index
} from 'typeorm';
import { Item } from './item.entity';

@Entity('locations')
export class Location {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @Column({ length: 50 })
  code: string;

  @Column({ length: 255 })
  name: string;

  @Column({ default: false, name: 'is_default' })
  isDefault: boolean;

  @Column({ default: true, name: 'is_active' })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

@Entity('inventory')
@Index(['companyId', 'itemId', 'locationId'], { unique: true })
export class Inventory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @Column({ name: 'item_id' })
  itemId: string;

  @ManyToOne(() => Item, i => i.inventory)
  @JoinColumn({ name: 'item_id' })
  item: Item;

  @Column({ name: 'location_id' })
  locationId: string;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0 })
  quantity: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'reserved_quantity' })
  reservedQuantity: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'unit_cost' })
  unitCost: number;

  @Column({ nullable: true, name: 'last_count_at' })
  lastCountAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

@Entity('inventory_movements')
@Index(['companyId', 'itemId', 'postingDate'])
export class InventoryMovement {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_id' })
  companyId: string;

  @Column({ name: 'item_id' })
  itemId: string;

  @Column({ name: 'location_id' })
  locationId: string;

  @Column({ length: 3 })  // IN / OUT
  direction: string;

  @Column({ type: 'decimal', precision: 19, scale: 4 })
  quantity: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'unit_cost' })
  unitCost: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'total_cost' })
  totalCost: number;

  @Column({ length: 50, name: 'reference_type' })
  referenceType: string;

  @Column({ name: 'reference_id' })
  referenceId: string;

  @Column({ type: 'date', name: 'posting_date' })
  postingDate: string;

  @Column({ name: 'created_by' })
  createdBy: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
