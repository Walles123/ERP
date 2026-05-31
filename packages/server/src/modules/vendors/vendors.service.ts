import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vendor } from '../../database/entities/vendor.entity';
import { VendorContact } from '../../database/entities/vendor-contact.entity';

@Injectable()
export class VendorsService {
  private readonly logger = new Logger(VendorsService.name);

  constructor(
    @InjectRepository(Vendor)
    private readonly vendorRepo: Repository<Vendor>,
    @InjectRepository(VendorContact)
    private readonly contactRepo: Repository<VendorContact>,
  ) {}

  async findAll(companyId: string) {
    return this.vendorRepo.find({
      where: { companyId, isDeleted: false },
      relations: ['contacts'],
      order: { vendorNo: 'ASC' },
    });
  }

  async findOne(companyId: string, id: string) {
    const vendor = await this.vendorRepo.findOne({
      where: { id, companyId, isDeleted: false },
      relations: ['contacts'],
    });
    if (!vendor) throw new NotFoundException('Vendor not found');
    return vendor;
  }

  async create(companyId: string, dto: any) {
    const count = await this.vendorRepo.count({ where: { companyId } });
    const vendorNo = `L-${String(count + 1).padStart(5, '0')}`;

    const vendor = this.vendorRepo.create({
      companyId,
      vendorNo,
      ...dto,
    });

    return this.vendorRepo.save(vendor);
  }

  async update(companyId: string, id: string, dto: any) {
    const vendor = await this.findOne(companyId, id);
    Object.assign(vendor, dto);
    return this.vendorRepo.save(vendor);
  }

  async remove(companyId: string, id: string) {
    const vendor = await this.findOne(companyId, id);
    vendor.isDeleted = true;
    await this.vendorRepo.save(vendor);
    return { deleted: true };
  }

  async addContact(companyId: string, vendorId: string, dto: any) {
    await this.findOne(companyId, vendorId);
    const contact = this.contactRepo.create({ vendorId, ...dto });
    return this.contactRepo.save(contact);
  }
}
