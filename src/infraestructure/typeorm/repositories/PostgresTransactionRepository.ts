import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from '../../../core/domain/entities/Transaction';
import { TransactionRepository } from '../../../core/domain/ports/outbound/TransactionRepository';
import { TransactionEntity } from '../entities/TransactionEntity';

@Injectable()
export class PostgresTransactionRepository implements TransactionRepository {
  constructor(
    @InjectRepository(TransactionEntity)
    private readonly transactionEntityRepository: Repository<TransactionEntity>,
  ) {}

  async create(transaction: Transaction): Promise<Transaction> {
    const transactionEntity = this.transactionEntityRepository.create(transaction);
    await this.transactionEntityRepository.save(transactionEntity);
    return transaction;
  }
}
