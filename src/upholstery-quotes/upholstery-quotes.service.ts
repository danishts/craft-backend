// import { Injectable, NotFoundException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';

// import { UpholsteryQuote } from './entities/upholstery-quote.entity';
// import { CreateUpholsteryQuoteDto } from './dto/create-upholstery-quote.dto';
// import { UpdateUpholsteryQuoteDto } from './dto/update-upholstery-quote.dto';

// @Injectable()
// export class UpholsteryQuotesService {

//   constructor(
//     @InjectRepository(UpholsteryQuote)
//     private readonly quoteRepository: Repository<UpholsteryQuote>,
//   ) {}

//   // CREATE
//   async create(createDto: CreateUpholsteryQuoteDto) {
//     const quote = this.quoteRepository.create(createDto);
//     return this.quoteRepository.save(quote);
//   }


//   // GET ALL
//   async findAll() {
//     return this.quoteRepository.find({
//       order: {
//         id: 'DESC',
//       },
//     });
//   }


//   // GET ONE
//   async findOne(id: number) {

//     const quote = await this.quoteRepository.findOne({
//       where: { id },
//     });

//     if (!quote) {
//       throw new NotFoundException('Quote not found');
//     }

//     return quote;
//   }


//   // UPDATE
//   async update(
//     id: number,
//     updateDto: UpdateUpholsteryQuoteDto,
//   ) {

//     const quote = await this.findOne(id);

//     Object.assign(quote, updateDto);

//     return this.quoteRepository.save(quote);
//   }


//   // DELETE
//   async remove(id: number) {

//     const quote = await this.findOne(id);

//     return this.quoteRepository.remove(quote);
//   }

// }
















import { Injectable, NotFoundException } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { UpholsteryQuote } from './entities/upholstery-quote.entity';

import { CreateUpholsteryQuoteDto } from './dto/create-upholstery-quote.dto';

import { UpdateUpholsteryQuoteDto } from './dto/update-upholstery-quote.dto';



@Injectable()
export class UpholsteryQuotesService {


  constructor(
    @InjectRepository(UpholsteryQuote)
    private readonly quoteRepository: Repository<UpholsteryQuote>,
  ) {}



  // CREATE
  async create(createDto: CreateUpholsteryQuoteDto) {

    const quote = this.quoteRepository.create(createDto);

    return this.quoteRepository.save(quote);

  }



  // GET ALL
  async findAll() {

    return this.quoteRepository.find({
      order:{
        id:'DESC',
      },
    });

  }



  // GET ONE
  async findOne(id:number){

    const quote = await this.quoteRepository.findOne({
      where:{id},
    });


    if(!quote){

      throw new NotFoundException(
        "Quote not found"
      );

    }


    return quote;

  }




  // UPDATE
  async update(
    id:number,
    updateDto:UpdateUpholsteryQuoteDto,
  ){

    const quote = await this.findOne(id);


    Object.assign(
      quote,
      updateDto
    );


    return this.quoteRepository.save(quote);

  }





  // DELETE
  async remove(id:number){

    const quote = await this.findOne(id);


    await this.quoteRepository.remove(quote);


    return {
      message:"Quote deleted successfully"
    };

  }


}