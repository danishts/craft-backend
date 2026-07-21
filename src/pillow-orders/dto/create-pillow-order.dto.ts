import { IsString, IsNotEmpty } from 'class-validator';


export class CreatePillowOrderDto {


  @IsString()
  @IsNotEmpty()
  'customer': string;



  @IsString()
  @IsNotEmpty()
  'pillow': string;



  @IsString()
  @IsNotEmpty()
  'status': string;



  @IsString()
  @IsNotEmpty()
  'fabric': string;



  @IsString()
  @IsNotEmpty()
  'date': string;


}