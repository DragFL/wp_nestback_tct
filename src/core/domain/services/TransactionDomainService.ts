import { Inject, Injectable } from '@nestjs/common';
import { Transaction, TransactionStatus } from '../entities/Transaction';
import type { TransactionRepository } from '../ports/outbound/TransactionRepository';
import type { TransactionService, CreateTransactionData } from '../ports/inbound/TransactionService';
import type { ProductRepository } from '../ports/outbound/ProductRepository';
import { WPClient } from '../../../infraestructure/clients/WPClient';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TransactionDomainService implements TransactionService {
  constructor(
    @Inject('TransactionRepository')
    private readonly transactionRepository: TransactionRepository,
    @Inject('ProductRepository')
    private readonly productRepository: ProductRepository,
    private readonly wpClient: WPClient,
  ) {}

  async createTransaction(data: CreateTransactionData): Promise<Transaction> {
    const { productId, amount, paymentToken } = data;

    // 1. Get product and check stock (simplified logic)
    // In a real scenario, you would fetch the product and perform more complex validation
    // const product = await this.productRepository.findById(productId);
    // if (!product || product.stock < 1) {
    //   throw new Error('Product not available');
    // }

    // 2. Create payment source
    const paymentSource = await this.wpClient.createPaymentSource(paymentToken);

    // 3. Create and save transaction
    const newTransaction = new Transaction(
      uuidv4(),
      productId,
      amount,
      TransactionStatus.PENDING,
      new Date(),
      new Date(),
      paymentSource.id,
    );

    return this.transactionRepository.create(newTransaction);
  }
}
