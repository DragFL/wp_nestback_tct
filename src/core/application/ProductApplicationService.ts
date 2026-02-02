import { Inject, Injectable } from '@nestjs/common';
import { Product } from '../../core/domain/entities/Product';
import type { ProductService } from '../../core/domain/ports/inbound/ProductService';

@Injectable()
export class ProductApplicationService {
  constructor(
    @Inject('ProductService')
    private readonly productService: ProductService,
  ) {}

  async getProducts(): Promise<Product[]> {
    return this.productService.getAllProducts();
  }
}