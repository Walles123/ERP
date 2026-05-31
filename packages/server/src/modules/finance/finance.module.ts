import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import {
  ChartOfAccount, FiscalYear, FiscalPeriod, JournalEntryType,
  JournalEntry, JournalLine, CustomerTransaction, VendorTransaction,
  BankReconciliation, AuditLog
} from '../../database/entities/finance.entity';
import { FinanceController } from './finance.controller';
import { FinanceService } from './finance.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ChartOfAccount, FiscalYear, FiscalPeriod, JournalEntryType,
      JournalEntry, JournalLine, CustomerTransaction, VendorTransaction,
      BankReconciliation, AuditLog
    ]),
    AuthModule,
  ],
  controllers: [FinanceController],
  providers: [FinanceService],
  exports: [FinanceService],
})
export class FinanceModule {}
