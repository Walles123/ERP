import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventory } from '../../database/entities/inventory.entity';
import { InventoryMovement } from '../../database/entities/inventory.entity';

@Injectable()
export class InventoryService {
  private readonly logger = new Logger(InventoryService.name);

  constructor(
    @InjectRepository(Inventory)
    private readonly inventoryRepo: Repository<Inventory>,
    @InjectRepository(InventoryMovement)
    private readonly movementRepo: Repository<InventoryMovement>,
  ) {}

  async getInventory(companyId: string) {
    return this.inventoryRepo.find({
      where: { companyId },
      relations: ['item'],
    });
  }

  async getMovements(companyId: string, limit = 100) {
    return this.movementRepo.find({
      where: { companyId },
      relations: ['item'],
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  async postMovement(companyId: string, dto: any) {
    const movement = this.movementRepo.create({
      companyId,
      ...dto,
      postedAt: new Date(),
    });

    const saved = await this.movementRepo.save(movement);

    // Update inventory quantity
    const inventory = await this.inventoryRepo.findOne({
      where: {
        companyId,
        itemId: dto.itemId,
        locationId: dto.locationId || 'MAIN',
      },
    });

    if (inventory) {
      const qtyChange = dto.quantity * (dto.direction === 'IN' ? 1 : -1);
      await this.inventoryRepo.increment(
        { id: inventory.id },
        'quantity',
        qtyChange,
      );
    }

    return saved;
  }
}
