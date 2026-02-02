import { TokenizeCardData } from "./TokenizeCardDataDto";

export interface CreateTransactionData {
  productId: string;
  amount: number;
  cardData: TokenizeCardData;
  email:string;
  acceptancceToken1: string;
  acceptancceToken2: string;
}