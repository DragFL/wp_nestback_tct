import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { ProductEntity } from './typeorm/entities/ProductEntity';
import { TransactionEntity } from './typeorm/entities/TransactionEntity';
import { PostgresProductRepository } from './typeorm/repositories/PostgresProductRepository';
import { ProductRepository } from '../core/domain/ports/outbound/ProductRepository';
import { PostgresTransactionRepository } from './typeorm/repositories/PostgresTransactionRepository';
import { TransactionRepository } from '../core/domain/ports/outbound/TransactionRepository';
import { DatabaseModule } from './database/database.module';
import { WPClient } from './clients/WPClient';

@Module({
  imports: [
    TypeOrmModule.forFeature([ProductEntity, TransactionEntity]),
    DatabaseModule,
    HttpModule,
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
    WPClient,
  ],
  exports: ['ProductRepository', 'TransactionRepository', WPClient],
})
export class InfraestructureModule {}
