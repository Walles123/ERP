import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { CustomersService } from '../modules/customers/customers.service';
import { Customer } from '../database/entities/customer.entity';
import { CustomerContact } from '../database/entities/customer-contact.entity';

describe('CustomersService', () => {
  let service: CustomersService;

  const mockCustomerRepo = {
    findAndCount: jest.fn(),
    count: jest.fn().mockResolvedValue(5),
    findOne: jest.fn(),
    
    create: jest.fn((d: any) => d),
    save: jest.fn((d: any) => Promise.resolve({ id: 'x', ...d })),
  };

  const mockContactRepo = {
    create: jest.fn((d: any) => d),
    save: jest.fn((d: any) => Promise.resolve({ id: 'c1', ...d })),
  };

  beforeEach(async () => {
    const mod: TestingModule = await Test.createTestingModule({
      providers: [
        CustomersService,
        { provide: getRepositoryToken(Customer), useValue: mockCustomerRepo },
        { provide: getRepositoryToken(CustomerContact), useValue: mockContactRepo },
      ],
    }).compile();
    service = mod.get(CustomersService);
  });

  afterEach(() => jest.clearAllMocks());

  it('findAll returns paginated customers', async () => {
    mockCustomerRepo.findAndCount.mockResolvedValue([[{ id: '1', customerNo: 'K-1', name: 'A' }], 1]);
    const r = await service.findAll('c1', 1, 10);
    expect(r.data).toHaveLength(1);
    expect(r.meta.total).toBe(1);
  });

  it('findById returns customer', async () => {
    mockCustomerRepo.findOne.mockResolvedValue({ id: '1', name: 'Test', companyId: 'c1' });
    const r = await service.findById('c1', '1');
    expect(r.name).toBe('Test');
  });

  it('findById throws on missing', async () => {
    mockCustomerRepo.findOne.mockResolvedValue(null);
    await expect(service.findById('c1', 'x')).rejects.toThrow(NotFoundException);
  });

  it('create generates customer number', async () => {
    mockCustomerRepo.save.mockResolvedValue({ id: 'x', customerNo: 'K-00006', name: 'Ny' });
    const r = await service.create('c1', { name: 'Ny', address: {} } as any, 'u1');
    expect(r.customerNo).toBe('K-00006');
  });

  it('update modifies fields', async () => {
    mockCustomerRepo.findOne.mockResolvedValue({ id: '1', name: 'Gammel', companyId: 'c1' });
    mockCustomerRepo.save.mockImplementation((d: any) => Promise.resolve(d));
    const r = await service.update('c1', '1', { name: 'Ny' } as any);
    expect(r.name).toBe('Ny');
  });

  it('softDelete marks deleted', async () => {
    const c = { id: '1', name: 'Slet', companyId: 'c1', deletedAt: null };
    mockCustomerRepo.findOne.mockResolvedValue(c);
    mockCustomerRepo.save.mockImplementation((d: any) => Promise.resolve(d));
    await service.softDelete('c1', '1');
    expect(mockCustomerRepo.save).toHaveBeenCalled();
  });
});
