import { Product } from "./Product";

export enum TransactionStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
}

export class Transaction {
  id: string;
  products: Product[];
  amount: number;
  status: TransactionStatus;
  paymentSourceId?: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    id: string,
    products: Product[],
    amount: number,
    status: TransactionStatus,
    createdAt: Date,
    updatedAt: Date,
    paymentSourceId?: string,
  ) {
    this.id = id;
    this.products = products;
    this.amount = amount;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.paymentSourceId = paymentSourceId;
  }
}
