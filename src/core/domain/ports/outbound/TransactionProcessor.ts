import { CreateCardTransaction } from "src/core/shared/dto/CreateCardTransactionDataDto";
import { createPaymentSourceData } from "src/core/shared/dto/CreatePaymentSourceDataDto";
import { TokenizeCardData } from "src/core/shared/dto/TokenizeCardDataDto";
import { WPTransactionData } from "src/infraestructure/clients/WPdtos/WPCardTransactionDto";

export interface TransactionProcessor {
  tokenizeCard(data: TokenizeCardData): Promise<string>
  createPaymentSource(data: createPaymentSourceData): Promise<number>
  createCardTransaction(data: CreateCardTransaction): Promise<WPTransactionData>
}
