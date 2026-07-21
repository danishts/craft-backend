import { IsString, IsNotEmpty } from 'class-validator';

export class CreateUpholsteryQuoteDto {

  @IsString()
  @IsNotEmpty()
  'clientName': string;

  @IsString()
  @IsNotEmpty()
  'itemType': string;

  @IsString()
  @IsNotEmpty()
  'currentStatus': string;

  @IsString()
  @IsNotEmpty()
  'quotePriority': string;

  @IsString()
  @IsNotEmpty()
  'deliveryDate': string;

}