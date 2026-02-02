import { Inject, Injectable } from '@nestjs/common';
import type { Transaction } from '../domain/entities/Transaction';
import type { TransactionService, CreateTransactionData } from '../domain/ports/inbound/TransactionService';

@Injectable()
export class TransactionApplicationService {
  constructor(
    @Inject('TransactionService')
    private readonly transactionService: TransactionService,
  ) {}

  async createTransaction(data: CreateTransactionData): Promise<Transaction> {
    return this.transactionService.createTransaction(data);
  }
}
