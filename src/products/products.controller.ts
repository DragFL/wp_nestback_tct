import { Controller, Get } from '@nestjs/common';
import { ProductApplicationService } from '../core/application/ProductApplicationService';
import { Product } from '../core/domain/entities/Product';

@Controller('products')
export class ProductsController {
  constructor(private readonly productApplicationService: ProductApplicationService) {}

  @Get()
  async findAll(): Promise<Product[]> {
    return this.productApplicationService.getProducts();
  }
}

