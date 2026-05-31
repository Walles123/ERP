import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import {
  ChartOfAccount,
  JournalEntry,
  JournalLine,
} from '../../database/entities/finance.entity';

@Injectable()
export class FinanceService {
  private readonly logger = new Logger(FinanceService.name);

  constructor(
    @InjectRepository(ChartOfAccount)
    private readonly accountRepo: Repository<ChartOfAccount>,
    @InjectRepository(JournalEntry)
    private readonly journalRepo: Repository<JournalEntry>,
    @InjectRepository(JournalLine)
    private readonly journalLineRepo: Repository<JournalLine>,
  ) {}

  async getChartOfAccounts(companyId: string) {
    return this.accountRepo.find({
      where: { companyId, isBlocked: false },
      order: { accountNo: 'ASC' },
    });
  }

  async getJournalEntries(companyId: string) {
    return this.journalRepo.find({
      where: { companyId },
      relations: ['lines'],
      order: { postedAt: 'DESC' },
      take: 100,
    });
  }

  async postJournalEntry(companyId: string, dto: any) {
    const { lines, ...header } = dto;

    // Validate debit = credit
    const totalDebit = lines.reduce((s: number, l: any) => s + (l.debitAmount || 0), 0);
    const totalCredit = lines.reduce((s: number, l: any) => s + (l.creditAmount || 0), 0);

    if (Math.abs(totalDebit - totalCredit) > 0.01) {
      throw new Error('Debit must equal credit');
    }

    const entry = this.journalRepo.create({
      companyId,
      ...header,
      postedBy: dto.postedBy || 'system',
    });

    const savedEntry: any = await this.journalRepo.save(entry);

    const journalLines = lines.map((l: any, i: number) =>
      this.journalLineRepo.create({
        journalEntryId: savedEntry.id,
        lineNo: i + 1,
        ...l,
      }),
    );

    await this.journalLineRepo.save(journalLines);

    // Update account balances
    for (const line of lines) {
      if (line.debitAmount > 0) {
        await this.accountRepo.increment({ id: line.accountId }, 'balance', line.debitAmount);
      }
      if (line.creditAmount > 0) {
        await this.accountRepo.decrement({ id: line.accountId }, 'balance', line.creditAmount);
      }
    }

    return this.journalRepo.findOne({
      where: { id: savedEntry.id },
      relations: ['lines'],
    });
  }

  async getTrialBalance(companyId: string, fromDate?: string, toDate?: string) {
    const accounts = await this.accountRepo.find({
      where: { companyId, isBlocked: false },
      order: { accountNo: 'ASC' },
    });

    if (fromDate && toDate) {
      const entries = await this.journalRepo.find({
        where: { companyId, postingDate: Between(fromDate, toDate) as any },
        relations: ['lines'],
      });

      // Calculate period balances
      const accountBalances: Record<string, number> = {};
      for (const entry of entries) {
        for (const line of entry.lines) {
          if (!accountBalances[line.accountId]) accountBalances[line.accountId] = 0;
          accountBalances[line.accountId] += line.debitAmount - line.creditAmount;
        }
      }

      return accounts.map((a) => ({
        ...a,
        periodBalance: accountBalances[a.id] || 0,
      }));
    }

    return accounts;
  }
}
