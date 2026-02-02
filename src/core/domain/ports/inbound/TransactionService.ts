import { Transaction } from '../../entities/Transaction';
import { CreateTransactionData } from 'src/core/shared/dto/CreateTransactionDataDto';


export interface TransactionService {
  createTransaction(data: CreateTransactionData): Promise<Transaction>;
}
