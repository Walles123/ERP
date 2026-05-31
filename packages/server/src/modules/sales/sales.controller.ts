import {
  Controller, Get, Post, Put, Body, Param, UseGuards, HttpCode, HttpStatus
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CompanyId } from '../auth/current-user.decorator';
import { SalesOrdersService } from './sales.service';

@UseGuards(JwtAuthGuard)
@Controller('api/v1/sales-orders')
export class SalesOrdersController {
  constructor(private readonly service: SalesOrdersService) {}

  @Get()
  findAll(@CompanyId() companyId: string) {
    return this.service.findAll(companyId);
  }

  @Get(':id')
  findOne(@CompanyId() companyId: string, @Param('id') id: string) {
    return this.service.findOne(companyId, id);
  }

  @Post()
  create(@CompanyId() companyId: string, @Body() dto: any) {
    return this.service.create(companyId, dto);
  }

  @Put(':id/status')
  updateStatus(
    @CompanyId() companyId: string,
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    return this.service.updateStatus(companyId, id, status);
  }
}
