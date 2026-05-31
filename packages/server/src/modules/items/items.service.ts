import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from '../../database/entities/item.entity';

@Injectable()
export class ItemsService {
  private readonly logger = new Logger(ItemsService.name);

  constructor(
    @InjectRepository(Item)
    private readonly itemRepo: Repository<Item>,
  ) {}

  async findAll(companyId: string) {
    return this.itemRepo.find({
      where: { companyId, isDeleted: false },
      order: { itemNo: 'ASC' },
    });
  }

  async findOne(companyId: string, id: string) {
    const item = await this.itemRepo.findOne({
      where: { id, companyId, isDeleted: false },
    });
    if (!item) throw new NotFoundException('Item not found');
    return item;
  }

  async create(companyId: string, dto: any) {
    const count = await this.itemRepo.count({ where: { companyId } });
    const itemNo = `V-${String(count + 1).padStart(5, '0')}`;

    const item = this.itemRepo.create({
      companyId,
      itemNo,
      ...dto,
    });

    return this.itemRepo.save(item);
  }

  async update(companyId: string, id: string, dto: any) {
    const item = await this.findOne(companyId, id);
    Object.assign(item, dto);
    return this.itemRepo.save(item);
  }

  async remove(companyId: string, id: string) {
    const item = await this.findOne(companyId, id);
    item.isDeleted = true;
    await this.itemRepo.save(item);
    return { deleted: true };
  }
}
