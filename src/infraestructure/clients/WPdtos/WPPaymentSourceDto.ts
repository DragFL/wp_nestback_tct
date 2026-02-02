export interface WompiPaymentSourceData {
  id: number;
  type: "CARD";
  status: "AVAILABLE" | "UNAVAILABLE";
  token: string;
  customer_email: string;
  public_data: WompiCardPublicData;
}

export interface WompiCardPublicData {
  last_four: string;
  brand: string;
  exp_month: string;
  exp_year: string;
  card_holder: string;
}