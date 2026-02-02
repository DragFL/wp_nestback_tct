import { Transaction } from '../../entities/Transaction';

export interface CreateTransactionData {
  productId: string;
  amount: number;
  paymentToken: string;
}

export interface TransactionService {
  createTransaction(data: CreateTransactionData): Promise<Transaction>;
}
