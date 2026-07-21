import { IsString, IsNotEmpty } from 'class-validator';

export class CreateFabricManagementDto {
  @IsString()
  @IsNotEmpty()
  'fabricName': string;

  @IsString()
  @IsNotEmpty()
  'materialType': string;

  @IsString()
  @IsNotEmpty()
  'currentStatus': string;

  @IsString()
  @IsNotEmpty()
  'shipmentId': string;

  @IsString()
  @IsNotEmpty()
  'furnitureType': string;
}