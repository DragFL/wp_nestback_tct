export interface CreateTransactionDto {
  products: ProductsTransactionDto[];
  amount: number;
  cardData: TokenizeCardDto;
  email:string;
  acceptancceToken1: string;
  acceptancceToken2: string;
}

export interface TokenizeCardDto {
  number: string;
  cvc: string;
  exp_month: string;
  exp_year: string;
  card_holder: string;
}

export class ProductsTransactionDto {
    productId: number;
    quantity: number;
}