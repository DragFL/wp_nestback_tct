export interface WPCardTokenData {
  id: string;               // tok_test_...
  created_at: string;
  brand: string;            // VISA, MASTERCARD
  name: string;
  last_four: string;
  exp_year: string;
  exp_month: string;
}