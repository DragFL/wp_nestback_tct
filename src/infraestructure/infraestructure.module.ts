import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { ProductEntity } from './typeorm/entities/ProductEntity';
import { TransactionEntity } from './typeorm/entities/TransactionEntity';
import { PostgresProductRepository } from './typeorm/repositories/PostgresProductRepository';
import { PostgresTransactionRepository } from './typeorm/repositories/PostgresTransactionRepository';
import { DatabaseModule } from './database/database.module';
import { WPClient } from './clients/WPClient';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forFeature([ProductEntity, TransactionEntity]),
    DatabaseModule,
    HttpModule,
    ConfigModule,
  ],
  providers: [
    {
      provide: 'ProductRepository',
      useClass: PostgresProductRepository,
    },
    {
      provide: 'TransactionRepository',
      useClass: PostgresTransactionRepository,
    },
    {
      provide: 'TransactionProcessor',
      useClass: WPClient,
    },
  ],
  exports: ['ProductRepository', 'TransactionRepository', 'TransactionProcessor'],
})
export class InfraestructureModule {}
