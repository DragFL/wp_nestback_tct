export interface WPTransactionData {
  id: string;
  created_at: string;
  amount_in_cents: number;
  currency: "COP";
  reference: string;
  status:
    | "PENDING"
    | "APPROVED"
    | "DECLINED"
    | "VOIDED"
    | "ERROR";
  payment_method_type: "CARD";
  payment_method: WPCardPaymentMethod;
  customer_email: string;
}

export interface WPCardPaymentMethod {
  type: "CARD";
  extra?: {
    brand?: string;
    last_four?: string;
    authorization_code?: string;
  };
  installments: number;
}