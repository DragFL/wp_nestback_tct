import { Controller, Post, Body } from '@nestjs/common';
import { TransactionApplicationService } from '../core/application/TransactionApplicationService';
import { Transaction } from '../core/domain/entities/Transaction';

// DTO for creating a transaction
class CreateTransactionDto {
  productId: string;
  amount: number;
  paymentToken: string;
}

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionApplicationService: TransactionApplicationService) {}

  @Post()
  async create(@Body() createTransactionDto: CreateTransactionDto): Promise<Transaction> {
    return this.transactionApplicationService.createTransaction(createTransactionDto);
  }
}
