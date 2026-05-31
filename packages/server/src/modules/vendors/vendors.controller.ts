import {
  Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Headers, HttpCode, HttpStatus
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CompanyId } from '../auth/current-user.decorator';
import { VendorsService } from './vendors.service';

@UseGuards(JwtAuthGuard)
@Controller('api/v1/vendors')
export class VendorsController {
  constructor(private readonly service: VendorsService) {}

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

  @Put(':id')
  update(@CompanyId() companyId: string, @Param('id') id: string, @Body() dto: any) {
    return this.service.update(companyId, id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@CompanyId() companyId: string, @Param('id') id: string) {
    return this.service.remove(companyId, id);
  }

  @Post(':id/contacts')
  addContact(@CompanyId() companyId: string, @Param('id') id: string, @Body() dto: any) {
    return this.service.addContact(companyId, id, dto);
  }
}
