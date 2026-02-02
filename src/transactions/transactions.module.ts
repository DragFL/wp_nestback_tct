import { Module } from '@nestjs/common';
import { TransactionsController } from './transactions.controller';
import { CoreModule } from '../core/core.module';

@Module({
  imports: [CoreModule],
  controllers: [TransactionsController],
})
export class TransactionsModule {}
