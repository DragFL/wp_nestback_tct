import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { Transaction, TransactionStatus } from '../entities/Transaction';
import type { TransactionRepository } from '../ports/outbound/TransactionRepository';
import type { TransactionService } from '../ports/inbound/TransactionService';
import { v4 as uuidv4 } from 'uuid';
import { CreateTransactionData } from 'src/core/shared/dto/CreateTransactionDataDto';
import type { TransactionProcessor } from '../ports/outbound/TransactionProcessor';
import { WPTransactionData } from 'src/infraestructure/clients/WPdtos/WPCardTransactionDto';
import { AxiosError } from 'axios';
import { DataSource } from 'typeorm';
import type { ProductRepository } from '../ports/outbound/ProductRepository';

@Injectable()
export class TransactionDomainService implements TransactionService {
  constructor(
    @Inject('TransactionRepository')
    private readonly transactionRepository: TransactionRepository,
    @Inject('TransactionProcessor')
    private readonly transactionProcessor: TransactionProcessor,
    @Inject('ProductRepository')
    private readonly productRepository: ProductRepository,
    private readonly dataSource: DataSource,
  ) {}

  async executePayment(data: CreateTransactionData): Promise<WPTransactionData | undefined > {
    
    // 1) Tokenize card
    try {
    const cardToken = await this.transactionProcessor.tokenizeCard(data.cardData);

    // 2) Create payment source
    const sourceId = await this.transactionProcessor.createPaymentSource({
      cardToken,
      email: data.email,
      acceptanceToken1: data.acceptancceToken1,
      acceptanceToken2: data.acceptancceToken2
    });

    // 3) Create transaction
    const reference = `order-${Date.now()}`;
    const transactionResponse = await this.transactionProcessor.createCardTransaction({
      sourceId: sourceId.toString(),
      email: data.email,
      reference: reference,
      acceptanceToken1: data.acceptancceToken1,
      acceptanceToken2: data.acceptancceToken2
    });

    return transactionResponse
    } catch (err) {

      const error = err as AxiosError<any>;
      console.error("Error creando transacción", error.response?.data);
    }
  }

  async createTransaction(data: CreateTransactionData): Promise<any> {
    this.executePayment(data);
  }

  async create(dto: CreateTransactionData): Promise<Transaction> {
    
    const productIds = dto.products.map((p) => p.productId);
    const products = await this.productRepository.findMany(productIds);

    let total = 0;

    for (const item of dto.products) {
      const product = products.find(p => p.id === product.productId);

      if (!product) {
        throw new BadRequestException('Product not found');
      }

      if (product.stock < item.quantity) {
        throw new BadRequestException(
          `Not enough stock for product ${product.id}`,
        );
      }

      product.stock -= item.quantity;
      total += Number(product.price) * item.quantity;

      await this.productRepository.updateProduct(product);
    }

    const transaction = this.repository.saveTransaction(transaction);

    return this.repository.saveTransaction(manager, transaction);
  }


}

