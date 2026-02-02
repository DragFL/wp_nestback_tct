import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

const WP_API_URL = 'https://api-sandbox.co.uat.wompi.dev/v1';
const WP_PRIVATE_KEY = 'prv_stagtest_5i0ZGIGIFcDQifYsXxvsny7Y37tKqFWg';

@Injectable()
export class WPClient {
  constructor(private readonly httpService: HttpService) {}

  private getHeaders() {
    return {
      Authorization: `Bearer ${WP_PRIVATE_KEY}`,
      'Content-Type': 'application/json',
    };
  }

  // Example method for creating a payment source (will be needed for transactions)
  async createPaymentSource(paymentToken: string): Promise<any> {
    const url = `${WP_API_URL}/payment_sources`;
    const data = {
      type: 'CARD',
      token: paymentToken,
      customer_email: 'test@example.com', // This should be dynamic
    };

    const response = await firstValueFrom(
      this.httpService.post(url, data, { headers: this.getHeaders() }),
    );

    return response.data;
  }
}
