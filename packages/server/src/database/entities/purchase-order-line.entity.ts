import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn
} from 'typeorm';
import { PurchaseOrder } from './purchase-order.entity';

@Entity('purchase_order_lines')
export class PurchaseOrderLine {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'purchase_order_id' })
  purchaseOrderId: string;

  @ManyToOne(() => PurchaseOrder, po => po.lines)
  @JoinColumn({ name: 'purchase_order_id' })
  purchaseOrder: PurchaseOrder;

  @Column({ name: 'line_no' })
  lineNo: number;

  @Column({ name: 'item_id' })
  itemId: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'decimal', precision: 19, scale: 4 })
  quantity: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'received_quantity' })
  receivedQuantity: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'unit_price' })
  unitPrice: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0, name: 'discount_percent' })
  discountPercent: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'net_amount' })
  netAmount: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 25, name: 'vat_percent' })
  vatPercent: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'vat_amount' })
  vatAmount: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'gross_amount' })
  grossAmount: number;
}
