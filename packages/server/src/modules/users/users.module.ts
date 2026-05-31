import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { User, Role, Permission, UserRole, RolePermission } from '../../database/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Role, Permission, UserRole, RolePermission]),
    AuthModule,
  ],
  controllers: [],
  providers: [],
  exports: [],
})
export class UsersModule {}
