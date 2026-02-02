import { Module } from '@nestjs/common';
import { ProductApplicationService } from './application/ProductApplicationService';
import { ProductDomainService } from './domain/services/ProductDomainService';
import { ProductService } from './domain/ports/inbound/ProductService';
import { InfraestructureModule } from '../infraestructure/infraestructure.module';
import { TransactionApplicationService } from './application/TransactionApplicationService';
import { TransactionDomainService } from './domain/services/TransactionDomainService';
import { TransactionService } from './domain/ports/inbound/TransactionService';

@Module({
  imports: [InfraestructureModule], // Import InfraestructureModule to get repositories and clients
  providers: [
    {
      provide: 'ProductService',
      useClass: ProductDomainService,
    },
    ProductApplicationService,
    {
      provide: 'TransactionService',
      useClass: TransactionDomainService,
    },
    TransactionApplicationService,
  ],
  exports: [ProductApplicationService, TransactionApplicationService],
})
export class CoreModule {}
