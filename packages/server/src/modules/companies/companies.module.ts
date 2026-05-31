import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Company } from '../../database/entities/company.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Company]),
    AuthModule,
  ],
  controllers: [],
  providers: [],
  exports: [],
})
export class CompaniesModule {}
