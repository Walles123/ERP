import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn
} from 'typeorm';
import { SalesOrder } from './sales-order.entity';

@Entity('sales_order_lines')
export class SalesOrderLine {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'sales_order_id' })
  salesOrderId: string;

  @ManyToOne(() => SalesOrder, so => so.lines)
  @JoinColumn({ name: 'sales_order_id' })
  salesOrder: SalesOrder;

  @Column({ name: 'line_no' })
  lineNo: number;

  @Column({ name: 'item_id' })
  itemId: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'decimal', precision: 19, scale: 4 })
  quantity: number;

  @Column({ length: 10, default: 'STK', name: 'unit_of_measure' })
  unitOfMeasure: string;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'unit_price' })
  unitPrice: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0, name: 'discount_percent' })
  discountPercent: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'discount_amount' })
  discountAmount: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'net_amount' })
  netAmount: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 25, name: 'vat_percent' })
  vatPercent: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'vat_amount' })
  vatAmount: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, name: 'gross_amount' })
  grossAmount: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'delivered_quantity' })
  deliveredQuantity: number;

  @Column({ type: 'decimal', precision: 19, scale: 4, default: 0, name: 'invoiced_quantity' })
  invoicedQuantity: number;
}
