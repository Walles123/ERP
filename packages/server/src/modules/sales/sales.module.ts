import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { SalesOrder } from '../../database/entities/sales-order.entity';
import { SalesOrderLine } from '../../database/entities/sales-order-line.entity';
import { SalesOrdersController } from './sales.controller';
import { SalesOrdersService } from './sales.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([SalesOrder, SalesOrderLine]),
    AuthModule,
  ],
  controllers: [SalesOrdersController],
  providers: [SalesOrdersService],
  exports: [SalesOrdersService],
})
export class SalesModule {}
