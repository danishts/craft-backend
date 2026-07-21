// import {
//   Controller,
//   Get,
//   Post,
//   Body,
//   Param,
//   Patch,
//   Delete,
// } from '@nestjs/common';

// import { UpholsteryQuotesService } from './upholstery-quotes.service';
// import { CreateUpholsteryQuoteDto } from './dto/create-upholstery-quote.dto';
// import { UpdateUpholsteryQuoteDto } from './dto/update-upholstery-quote.dto';

// @Controller('upholstery-quotes')
// export class UpholsteryQuotesController {

//   constructor(
//     private readonly upholsteryQuotesService: UpholsteryQuotesService,
//   ) {}


//   // CREATE
//   @Post()
//   create(
//     @Body() createDto: CreateUpholsteryQuoteDto,
//   ) {
//     return this.upholsteryQuotesService.create(createDto);
//   }


//   // GET ALL
//   @Get()
//   findAll() {
//     return this.upholsteryQuotesService.findAll();
//   }


//   // GET ONE
//   @Get(':id')
//   findOne(
//     @Param('id') id: string,
//   ) {
//     return this.upholsteryQuotesService.findOne(+id);
//   }


//   // UPDATE
//   @Patch(':id')
//   update(
//     @Param('id') id: string,
//     @Body() updateDto: UpdateUpholsteryQuoteDto,
//   ) {
//     return this.upholsteryQuotesService.update(+id, updateDto);
//   }


//   // DELETE
//   @Delete(':id')
//   remove(
//     @Param('id') id: string,
//   ) {
//     return this.upholsteryQuotesService.remove(+id);
//   }

// }


































import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';

import { UpholsteryQuotesService } from './upholstery-quotes.service';
import { CreateUpholsteryQuoteDto } from './dto/create-upholstery-quote.dto';
import { UpdateUpholsteryQuoteDto } from './dto/update-upholstery-quote.dto';


@Controller('upholstery-quotes')
export class UpholsteryQuotesController {

  constructor(
    private readonly upholsteryQuotesService: UpholsteryQuotesService,
  ) {}


  // CREATE
  @Post()
  create(
    @Body() createDto: CreateUpholsteryQuoteDto,
  ) {
    return this.upholsteryQuotesService.create(createDto);
  }



  // GET ALL
  @Get()
  findAll() {
    return this.upholsteryQuotesService.findAll();
  }



  // GET ONE
  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.upholsteryQuotesService.findOne(+id);
  }



  // UPDATE
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateDto: UpdateUpholsteryQuoteDto,
  ) {
    return this.upholsteryQuotesService.update(+id, updateDto);
  }



  // DELETE
  @Delete(':id')
  remove(
    @Param('id') id: string,
  ) {
    return this.upholsteryQuotesService.remove(+id);
  }

}