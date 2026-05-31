import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PurchaseOrder } from '../../database/entities/purchase-order.entity';
import { PurchaseOrderLine } from '../../database/entities/purchase-order-line.entity';

@Injectable()
export class PurchaseOrdersService {
  private readonly logger = new Logger(PurchaseOrdersService.name);

  constructor(
    @InjectRepository(PurchaseOrder)
    private readonly orderRepo: Repository<PurchaseOrder>,
    @InjectRepository(PurchaseOrderLine)
    private readonly lineRepo: Repository<PurchaseOrderLine>,
  ) {}

  async findAll(companyId: string) {
    return this.orderRepo.find({
      where: { companyId },
      relations: ['vendor', 'lines'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(companyId: string, id: string) {
    const order = await this.orderRepo.findOne({
      where: { id, companyId },
      relations: ['vendor', 'lines'],
    });
    if (!order) throw new NotFoundException('Purchase order not found');
    return order;
  }

  async create(companyId: string, dto: any) {
    const count = await this.orderRepo.count({ where: { companyId } });
    const orderNo = `PO-${new Date().getFullYear()}-${String(count + 1).padStart(4, '0')}`;

    const { lines, ...header } = dto;

    let netAmount = 0;
    let vatAmount = 0;
    let grossAmount = 0;

    const orderLines = lines?.map((line: any, i: number) => {
      const qty = line.quantity || 0;
      const price = line.unitPrice || 0;
      const vatPct = line.vatPercent || 0;
      const discountPct = line.discountPercent || 0;
      const lineNet = qty * price;
      const discountAmt = lineNet * (discountPct / 100);
      const netAfterDiscount = lineNet - discountAmt;
      const lineVat = netAfterDiscount * (vatPct / 100);
      const lineGross = netAfterDiscount + lineVat;

      netAmount += netAfterDiscount;
      vatAmount += lineVat;
      grossAmount += lineGross;

      return {
        lineNo: i + 1,
        itemId: line.itemId,
        description: line.description || '',
        quantity: qty,
        receivedQuantity: 0,
        unitOfMeasure: line.unitOfMeasure || 'STK',
        unitPrice: price,
        discountPercent: discountPct,
        netAmount: netAfterDiscount,
        vatPercent: vatPct,
        vatAmount: lineVat,
        grossAmount: lineGross,
      };
    }) || [];

    const order = this.orderRepo.create({
      companyId,
      orderNo,
      ...header,
      netAmount,
      vatAmount,
      grossAmount,
      status: 'DRAFT',
    });

    const saved: any = await this.orderRepo.save(order);

    if (orderLines.length > 0) {
      const lineEntities = orderLines.map((l: any) =>
        this.lineRepo.create({ ...l, purchaseOrderId: saved.id }),
      );
      await this.lineRepo.save(lineEntities);
    }

    return this.findOne(companyId, saved.id);
  }

  async updateStatus(companyId: string, id: string, status: string) {
    const order = await this.findOne(companyId, id);
    order.status = status as any;
    return this.orderRepo.save(order);
  }
}
