import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { FinanceService } from '../modules/finance/finance.service';
import {
  ChartOfAccount, JournalEntry, JournalLine,
} from '../database/entities/finance.entity';

describe('FinanceService', () => {
  let service: FinanceService;

  const mockAccountRepo = {
    find: jest.fn(),
    increment: jest.fn().mockResolvedValue(undefined),
    decrement: jest.fn().mockResolvedValue(undefined),
  };
  const mockJournalRepo = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn((d: any) => d),
    save: jest.fn((d: any) => Promise.resolve({ id: 'entry-1', entryNo: 1, ...d })),
  };
  const mockJournalLineRepo = {
    create: jest.fn((d: any) => d),
    save: jest.fn((d: any) => Promise.resolve(d)),
  };

  beforeEach(async () => {
    const mod: TestingModule = await Test.createTestingModule({
      providers: [
        FinanceService,
        { provide: getRepositoryToken(ChartOfAccount), useValue: mockAccountRepo },
        { provide: getRepositoryToken(JournalEntry), useValue: mockJournalRepo },
        { provide: getRepositoryToken(JournalLine), useValue: mockJournalLineRepo },
      ],
    }).compile();
    service = mod.get(FinanceService);
  });

  afterEach(() => jest.clearAllMocks());

  it('getChartOfAccounts returns active accounts', async () => {
    mockAccountRepo.find.mockResolvedValue([
      { id: 'a1', accountNo: '1000', name: 'Likvide midler', balance: 50000 },
      { id: 'a2', accountNo: '2000', name: 'Varelagre', balance: 20000 },
    ]);
    const r = await service.getChartOfAccounts('c1');
    expect(r).toHaveLength(2);
    expect(r[0].accountNo).toBe('1000');
  });

  it('getJournalEntries returns recent entries', async () => {
    mockJournalRepo.find.mockResolvedValue([
      { id: 'e1', entryNo: 1, lines: [], postedAt: new Date() },
    ]);
    const r = await service.getJournalEntries('c1');
    expect(r).toHaveLength(1);
  });

  it('postJournalEntry validates debit = credit', async () => {
    mockJournalRepo.save.mockResolvedValue({ id: 'e1', entryNo: 1 });
    mockJournalRepo.findOne.mockResolvedValue({ id: 'e1', entryNo: 1, lines: [] });

    const dto = {
      postingDate: '2026-06-01',
      description: 'Test',
      lines: [
        { accountId: 'a1', debitAmount: 100, creditAmount: 0 },
        { accountId: 'a2', debitAmount: 0, creditAmount: 100 },
      ],
    };

    const r = await service.postJournalEntry('c1', dto);
    expect(r).toBeDefined();
    expect(mockAccountRepo.increment).toHaveBeenCalledWith({ id: 'a1' }, 'balance', 100);
    expect(mockAccountRepo.decrement).toHaveBeenCalledWith({ id: 'a2' }, 'balance', 100);
  });

  it('postJournalEntry throws when debit != credit', async () => {
    const dto = {
      postingDate: '2026-06-01',
      lines: [
        { accountId: 'a1', debitAmount: 100, creditAmount: 0 },
        { accountId: 'a2', debitAmount: 0, creditAmount: 50 },
      ],
    };

    await expect(service.postJournalEntry('c1', dto)).rejects.toThrow('Debit must equal credit');
  });
});
