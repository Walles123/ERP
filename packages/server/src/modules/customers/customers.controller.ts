import {
  Controller, Get, Post, Put, Delete, Body, Param, Query,
  UseGuards, HttpCode, HttpStatus
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CompanyId, CurrentUser } from '../auth/current-user.decorator';
import { CustomersService } from './customers.service';
import { CreateCustomerRequest, UpdateCustomerRequest } from '../../shared';

@ApiTags('Customers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Get()
  @ApiOperation({ summary: 'Get all customers (paginated)' })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'pageSize', required: false })
  @ApiQuery({ name: 'sort', required: false })
  @ApiQuery({ name: 'filter', required: false })
  async findAll(
    @CompanyId() companyId: string,
    @Query('page') page?: number,
    @Query('pageSize') pageSize?: number,
    @Query('sort') sort?: string,
    @Query('filter') filter?: string,
  ) {
    return this.customersService.findAll(companyId, page, pageSize, sort, filter);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get customer by ID' })
  async findById(@CompanyId() companyId: string, @Param('id') id: string) {
    return this.customersService.findById(companyId, id);
  }

  @Post()
  @ApiOperation({ summary: 'Create new customer' })
  async create(
    @CompanyId() companyId: string,
    @CurrentUser('id') userId: string,
    @Body() dto: CreateCustomerRequest,
  ) {
    return this.customersService.create(companyId, dto, userId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update customer' })
  async update(
    @CompanyId() companyId: string,
    @Param('id') id: string,
    @Body() dto: UpdateCustomerRequest,
  ) {
    return this.customersService.update(companyId, id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Soft delete customer' })
  async remove(@CompanyId() companyId: string, @Param('id') id: string) {
    await this.customersService.softDelete(companyId, id);
  }

  @Get(':id/contacts')
  @ApiOperation({ summary: 'Get customer contacts' })
  async getContacts(@CompanyId() companyId: string, @Param('id') id: string) {
    return this.customersService.getContacts(companyId, id);
  }

  @Post(':id/contacts')
  @ApiOperation({ summary: 'Add customer contact' })
  async addContact(
    @CompanyId() companyId: string,
    @Param('id') id: string,
    @Body() dto: any,
  ) {
    return this.customersService.addContact(companyId, id, dto);
  }
}
