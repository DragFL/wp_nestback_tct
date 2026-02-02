import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { CoreModule } from '../core/core.module'; // Import CoreModule

@Module({
  imports: [CoreModule], // Add CoreModule to imports
  controllers: [ProductsController],
})
export class ProductsModule {}
