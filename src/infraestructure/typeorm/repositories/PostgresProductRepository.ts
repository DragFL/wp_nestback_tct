import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../../../core/domain/entities/Product';
import { ProductRepository } from '../../../core/domain/ports/outbound/ProductRepository';
import { ProductEntity } from '../entities/ProductEntity';

@Injectable()
export class PostgresProductRepository implements ProductRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productEntityRepository: Repository<ProductEntity>,
  ) {}

  async findAll(): Promise<Product[]> {
    const productEntities = await this.productEntityRepository.find();
    return productEntities.map(entity => new Product(entity.id, entity.name, entity.description, entity.price, entity.stock));
  }
}
