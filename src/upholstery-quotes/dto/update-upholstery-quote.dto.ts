import { PartialType } from '@nestjs/mapped-types';
import { CreateUpholsteryQuoteDto } from './create-upholstery-quote.dto';

export class UpdateUpholsteryQuoteDto extends PartialType(
  CreateUpholsteryQuoteDto,
) {}