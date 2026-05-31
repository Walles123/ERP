import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, Like } from 'typeorm';
import { Customer } from '../../database/entities/customer.entity';
import { CustomerContact } from '../../database/entities/customer-contact.entity';
import { CreateCustomerRequest, UpdateCustomerRequest, PaginatedResponse } from '../../shared';

@Injectable()
export class CustomersService {
  private readonly logger = new Logger(CustomersService.name);

  constructor(
    @InjectRepository(Customer)
    private readonly customerRepo: Repository<Customer>,
    @InjectRepository(CustomerContact)
    private readonly contactRepo: Repository<CustomerContact>,
  ) {}

  async findAll(
    companyId: string,
    page = 1,
    pageSize = 50,
    sort?: string,
    filter?: string,
  ): Promise<PaginatedResponse<Customer>> {
    const where: FindOptionsWhere<Customer> = {
      companyId,
      isDeleted: false,
    };

    // Simple filter support: name:eq:something
    if (filter) {
      const [field, , value] = filter.split(':');
      if (field === 'name') {
        where.name = Like(`%${value}%`);
      } else if (field === 'cvr') {
        where.cvr = value;
      }
    }

    const [data, total] = await this.customerRepo.findAndCount({
      where,
      order: sort ? { [sort.split(':')[0]]: sort.split(':')[1] || 'ASC' } : { customerNo: 'ASC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return {
      data,
      meta: {
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  }

  async findById(companyId: string, id: string): Promise<Customer> {
    const customer = await this.customerRepo.findOne({
      where: { id, companyId, isDeleted: false },
      relations: ['contacts'],
    });
    if (!customer) throw new NotFoundException('Customer not found');
    return customer;
  }

  async create(companyId: string, dto: CreateCustomerRequest, userId: string): Promise<Customer> {
    // Generate customer number
    const count = await this.customerRepo.count({ where: { companyId } });
    const customerNo = `K${String(count + 1).padStart(5, '0')}`;

    const customer = this.customerRepo.create({
      companyId,
      customerNo,
      name: dto.name,
      name2: dto.name2,
      addressLine1: dto.address.addressLine1,
      addressLine2: dto.address.addressLine2,
      postalCode: dto.address.postalCode,
      city: dto.address.city,
      countryCode: dto.address.countryCode || 'DK',
      phone: dto.contact?.phone,
      email: dto.contact?.email,
      cvr: dto.cvr,
      vatNumber: dto.vatNumber,
      creditLimit: dto.creditLimit || 0,
      paymentTermsCode: dto.paymentTermsCode || '30D',
      currencyCode: dto.currencyCode || 'DKK',
      discountPercent: dto.discountPercent || 0,
    });

    return this.customerRepo.save(customer);
  }

  async update(companyId: string, id: string, dto: UpdateCustomerRequest): Promise<Customer> {
    const customer = await this.findById(companyId, id);

    if (dto.name !== undefined) customer.name = dto.name;
    if (dto.name2 !== undefined) customer.name2 = dto.name2;
    if (dto.cvr !== undefined) customer.cvr = dto.cvr;
    if (dto.vatNumber !== undefined) customer.vatNumber = dto.vatNumber;
    if (dto.creditLimit !== undefined) customer.creditLimit = dto.creditLimit;
    if (dto.paymentTermsCode !== undefined) customer.paymentTermsCode = dto.paymentTermsCode;
    if (dto.currencyCode !== undefined) customer.currencyCode = dto.currencyCode;
    if (dto.discountPercent !== undefined) customer.discountPercent = dto.discountPercent;
    if (dto.blocked !== undefined) customer.blocked = dto.blocked;
    if (dto.blockedReason !== undefined) customer.blockedReason = dto.blockedReason;

    if (dto.address) {
      customer.addressLine1 = dto.address.addressLine1;
      customer.addressLine2 = dto.address.addressLine2;
      customer.postalCode = dto.address.postalCode;
      customer.city = dto.address.city;
      customer.countryCode = dto.address.countryCode;
    }

    if (dto.contact) {
      customer.phone = dto.contact.phone;
      customer.email = dto.contact.email;
    }

    return this.customerRepo.save(customer);
  }

  async softDelete(companyId: string, id: string): Promise<void> {
    const customer = await this.findById(companyId, id);
    customer.isDeleted = true;
    customer.deletedAt = new Date();
    await this.customerRepo.save(customer);
  }

  async getContacts(companyId: string, customerId: string): Promise<CustomerContact[]> {
    return this.contactRepo.find({
      where: { customerId },
      order: { isPrimary: 'DESC', name: 'ASC' },
    });
  }

  async addContact(_companyId: string, customerId: string, dto: any): Promise<any> {
    const contact = this.contactRepo.create({
      customerId,
      ...dto,
    });
    return this.contactRepo.save(contact);
  }
}
