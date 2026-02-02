import { Inject, Injectable } from '@nestjs/common';
import type { Transaction } from '../domain/entities/Transaction';
import type { TransactionService } from '../domain/ports/inbound/TransactionService';
import { CreateTransactionDto } from 'src/transactions/dto/CreateTransactionDTO';

@Injectable()
export class TransactionApplicationService {
  constructor(
    @Inject('TransactionService')
    private readonly transactionService: TransactionService,
  ) {}

  async createTransaction(data: CreateTransactionDto): Promise<Transaction> {
    //Here the external contract is converted to the internal
    return this.transactionService.createTransaction(data);
  }

}
