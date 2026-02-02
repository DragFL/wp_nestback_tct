import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from '../typeorm/entities/ProductEntity';
import { SeedService } from './seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([ProductEntity])],
  providers: [SeedService],
  exports: [SeedService], // Export SeedService if it needs to be used by other modules
})
export class DatabaseModule {}
