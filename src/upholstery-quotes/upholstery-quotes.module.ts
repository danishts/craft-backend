import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UpholsteryQuote } from './entities/upholstery-quote.entity';
import { UpholsteryQuotesService } from './upholstery-quotes.service';
import { UpholsteryQuotesController } from './upholstery-quotes.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UpholsteryQuote,
    ]),
  ],

  controllers: [
    UpholsteryQuotesController,
  ],

  providers: [
    UpholsteryQuotesService,
  ],

  exports: [
    UpholsteryQuotesService,
  ],
})
export class UpholsteryQuotesModule {}