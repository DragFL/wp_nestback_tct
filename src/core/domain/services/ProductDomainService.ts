import { Inject, Injectable } from '@nestjs/common';
import { Product } from '../entities/Product';
import type { ProductRepository } from '../ports/outbound/ProductRepository';
import { ProductService } from '../ports/inbound/ProductService';

@Injectable()
export class ProductDomainService implements ProductService {
  constructor(
    @Inject('ProductRepository')
    private readonly productRepository: ProductRepository,
  ) {}

  async getAllProducts(): Promise<Product[]> {
    return this.productRepository.findAll();
  }
}