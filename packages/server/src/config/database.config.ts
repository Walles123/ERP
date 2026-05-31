import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { SnakeNamingStrategy } from './snake-naming.strategy';

export class DatabaseConfig {
  static getTypeOrmConfig(config: ConfigService): TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: config.get('DB_HOST', 'localhost'),
      port: config.get<number>('DB_PORT', 5432),
      username: config.get('DB_USERNAME', 'postgres'),
      password: config.get('DB_PASSWORD', 'postgres'),
      database: config.get('DB_DATABASE', 'modern_erp'),
      entities: [__dirname + '/../database/entities/*.entity{.ts,.js}'],
      migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
      synchronize: config.get('NODE_ENV') !== 'production',
      logging: config.get('DB_LOGGING', 'false') === 'true',
      namingStrategy: new SnakeNamingStrategy(),
      extra: {
        max: config.get<number>('DB_POOL_SIZE', 20),
        connectionTimeoutMillis: 5000,
        idleTimeoutMillis: 30000,
      },
      ssl: config.get('DB_SSL', 'false') === 'true'
        ? { rejectUnauthorized: false }
        : false,
    };
  }
}
