import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config'; // Import ConfigModule
import { CoreModule } from './core/core.module';
import { InfraestructureModule } from './infraestructure/infraestructure.module';
import { ProductsModule } from './products/products.module';
import { ProductEntity } from './infraestructure/typeorm/entities/ProductEntity';
import { TransactionEntity } from './infraestructure/typeorm/entities/TransactionEntity'; // Import TransactionEntity
import { TransactionsModule } from './transactions/transactions.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Makes the ConfigModule available everywhere
      envFilePath: '.env', // Specify the path to your .env file
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres', // Replace with your PostgreSQL username
      password: 'admin123', // Replace with your PostgreSQL password
      database: 'wp_database_tct', // Replace with your PostgreSQL database name
      entities: [ProductEntity, TransactionEntity], // Add TransactionEntity to entities array
      synchronize: true, // synchronize should be used with caution in production
    }),
    CoreModule,
    InfraestructureModule,
    ProductsModule,
    TransactionsModule,
  ],
})
export class AppModule {}
