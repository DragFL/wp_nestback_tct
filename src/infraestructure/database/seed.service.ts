import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid'; // Import uuidv4
import { ProductEntity } from '../typeorm/entities/ProductEntity';
import { Product } from '../../core/domain/entities/Product'; // Import the domain Product

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) {}

  async onModuleInit() {
    await this.seedProducts();
  }

  private async seedProducts() {
    const productsCount = await this.productRepository.count();

    if (productsCount === 0) {
      const dummyProducts: ProductEntity[] = [
        { id: uuidv4(), name: 'Laptop', description: 'Powerful laptop for coding', price: 1200, stock: 10 },
        { id: uuidv4(), name: 'Keyboard', description: 'Mechanical keyboard with RGB', price: 150, stock: 25 },
        { id: uuidv4(), name: 'Mouse', description: 'Gaming mouse with high DPI', price: 75, stock: 30 },
        { id: uuidv4(), name: 'Monitor', description: '27-inch 4K monitor', price: 400, stock: 8 },
        { id: uuidv4(), name: 'Webcam', description: 'Full HD webcam for streaming', price: 60, stock: 15 },
      ];

      await this.productRepository.save(dummyProducts);
      console.log('Dummy products seeded successfully!');
    } else {
      console.log('Products already exist, skipping seeding.');
    }
  }
}
