import { PartialType } from '@nestjs/mapped-types';
import { CreatePillowOrderDto } from './create-pillow-order.dto';


export class UpdatePillowOrderDto extends PartialType(
  CreatePillowOrderDto,
) {}