import { Inject, Injectable } from '@nestjs/common';
import { Transaction, TransactionStatus } from '../entities/Transaction';
import type { TransactionRepository } from '../ports/outbound/TransactionRepository';
import type { TransactionService } from '../ports/inbound/TransactionService';
import { v4 as uuidv4 } from 'uuid';
import { CreateTransactionData } from 'src/core/shared/dto/CreateTransactionDataDto';
import type { TransactionProcessor } from '../ports/outbound/TransactionProcessor';
import { WPTransactionData } from 'src/infraestructure/clients/WPdtos/WPCardTransactionDto';
import { AxiosError } from 'axios';

@Injectable()
export class TransactionDomainService implements TransactionService {
  constructor(
    @Inject('TransactionRepository')
    private readonly transactionRepository: TransactionRepository,
    @Inject('TransactionProcessor')
    private readonly transactionProcessor: TransactionProcessor,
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


}

