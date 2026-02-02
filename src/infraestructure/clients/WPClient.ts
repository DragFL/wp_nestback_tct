import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { ConfigService } from '@nestjs/config'; // Import ConfigService
import { TokenizeCardData } from 'src/core/shared/dto/TokenizeCardDataDto';
import { createPaymentSourceData } from 'src/core/shared/dto/CreatePaymentSourceDataDto';
import { CreateCardTransaction } from 'src/core/shared/dto/CreateCardTransactionDataDto';
import { WPCardTokenData } from './WPdtos/WPcardTokenDto';
import { WPApiResponse } from './WPdtos/WPApiResponseDto';
import { WompiPaymentSourceData } from './WPdtos/WPPaymentSourceDto';
import { WPTransactionData } from './WPdtos/WPCardTransactionDto';
import { TransactionProcessor } from 'src/core/domain/ports/outbound/TransactionProcessor';
import { AxiosError } from 'axios';
import { createHash } from 'crypto';

@Injectable()
export class WPClient implements TransactionProcessor {
  private readonly WP_API_URL: string;
  private readonly WP_PUBLIC_KEY: string;
  private readonly WP_PRIVATE_KEY: string;
  private readonly WP_INTEGRITY_KEY: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService, // Inject ConfigService
  ) {
    this.WP_API_URL = this.configService.get<string>('WP_API_URL', 'https://api-sandbox.co.uat.wompi.dev/v1');
    this.WP_PUBLIC_KEY = this.configService.get<string>('WP_PUBLIC_KEY')!;
    this.WP_PRIVATE_KEY = this.configService.get<string>('WP_PRIVATE_KEY')!;
    this.WP_INTEGRITY_KEY = this.configService.get<string>('WP_INTEGRITY_KEY')!;
  }

  private getHeaders(usePrivateKey: boolean = true) {
    const key = usePrivateKey ? this.WP_PRIVATE_KEY : this.WP_PUBLIC_KEY;
    return {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    };
  }

  // Example method for creating a payment source (will be needed for transactions)
  async createPaymentSource(createPaymentSource: createPaymentSourceData): Promise<number> {
    const url = `${this.WP_API_URL}/payment_sources`;

    const data = {
      type: "CARD",
      token: createPaymentSource.cardToken,
      customer_email: createPaymentSource.email,
      acceptance_token: createPaymentSource.acceptanceToken1,
    };

    try {
      const res = await firstValueFrom(this.httpService.post<WPApiResponse<WompiPaymentSourceData>>(url, data, {
        headers: this.getHeaders(true)
      }));

      return res.data.data.id; 
    } catch (err) {
      const error = err as AxiosError<any>;
      console.error("Error creando paymentSource", JSON.stringify(error.response?.data));
      throw err;
    }
  }

  async tokenizeCard(cardData: TokenizeCardData): Promise<string> {
    const url = `${this.WP_API_URL}/tokens/cards`;

    try {
      const res = await firstValueFrom(this.httpService.post<WPApiResponse<WPCardTokenData>>(url, cardData, {
        headers: this.getHeaders(false)
      }));

      return res.data.data.id 

    } catch (err) {
      
      const error = err as AxiosError<any>;
      console.error("Error creando tokenizeCard", error.response?.data);
      throw err;
    }
  }

  async createCardTransaction(transactionData: CreateCardTransaction): Promise<WPTransactionData> {
    const url = `${this.WP_API_URL}/transactions`;

    const integritySignature = this.createIntegritySignature(transactionData.reference,500000,"COP");
    const data = {
    payment_method: {
      type: "CARD",
      installments: 1
    },
    payment_method_type: "CARD",
    amount_in_cents: 500000,        // ejemplo: 5,000.00 COP
    currency: "COP",
    customer_email: transactionData.email,
    reference: transactionData.reference,
    payment_source_id: transactionData.sourceId,
    acceptance_token: transactionData.acceptanceToken1,
    signature: integritySignature,
    };


    try {
      const res = await firstValueFrom(this.httpService.post<WPApiResponse<WPTransactionData>>(url, data, {
        headers: this.getHeaders(true)
    }));

      return res.data.data;
    } catch (err) {
        
      const error = err as AxiosError<any>;
      console.error("Error creando CardTransaction", JSON.stringify(error.response?.data));
      throw err;
    }
  }

  createIntegritySignature(
    reference: string,
    amountInCents: number,
    currency: string,
    
  ): string {
    const secret = this.WP_INTEGRITY_KEY;

    const payload = `${reference}${amountInCents}${currency}${secret}`;

    return createHash("sha256")
      .update(payload)
      .digest("hex");
  }



}
