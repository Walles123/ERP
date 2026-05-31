import {
  Controller, Get, Post, Body, Query, UseGuards
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CompanyId } from '../auth/current-user.decorator';
import { InventoryService } from './inventory.service';

@UseGuards(JwtAuthGuard)
@Controller('api/v1/inventory')
export class InventoryController {
  constructor(private readonly service: InventoryService) {}

  @Get()
  getInventory(@CompanyId() companyId: string) {
    return this.service.getInventory(companyId);
  }

  @Get('movements')
  getMovements(
    @CompanyId() companyId: string,
    @Query('limit') limit?: number,
  ) {
    return this.service.getMovements(companyId, limit || 100);
  }

  @Post('movements')
  postMovement(@CompanyId() companyId: string, @Body() dto: any) {
    return this.service.postMovement(companyId, dto);
  }
}
