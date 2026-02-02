import { TokenizeCardData } from "./TokenizeCardDataDto";


export interface CreateTransactionData {
  products: ProductsTransactionData[];
  amount: number;
  cardData: TokenizeCardData;
  email:string;
  acceptancceToken1: string;
  acceptancceToken2: string;
}

export class ProductsTransactionData {
    productId: number;
    quantity: number;
}