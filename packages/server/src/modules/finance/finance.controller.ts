import {
  Controller, Get, Post, Body, Param, Query, UseGuards
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CompanyId } from '../auth/current-user.decorator';
import { FinanceService } from './finance.service';

@UseGuards(JwtAuthGuard)
@Controller('api/v1/finance')
export class FinanceController {
  constructor(private readonly service: FinanceService) {}

  @Get('chart-of-accounts')
  getAccounts(@CompanyId() companyId: string) {
    return this.service.getChartOfAccounts(companyId);
  }

  @Get('journal-entries')
  getJournal(@CompanyId() companyId: string) {
    return this.service.getJournalEntries(companyId);
  }

  @Post('journal-entries')
  postJournal(@CompanyId() companyId: string, @Body() dto: any) {
    return this.service.postJournalEntry(companyId, dto);
  }

  @Get('trial-balance')
  getTrialBalance(
    @CompanyId() companyId: string,
    @Query('fromDate') fromDate?: string,
    @Query('toDate') toDate?: string,
  ) {
    return this.service.getTrialBalance(companyId, fromDate, toDate);
  }
}
