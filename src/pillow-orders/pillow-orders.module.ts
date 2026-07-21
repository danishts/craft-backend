import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { PillowOrdersController } from './pillow-orders.controller';

import { PillowOrdersService } from './pillow-orders.service';

import { PillowOrder } from './entities/pillow-order.entity';



@Module({

imports:[
TypeOrmModule.forFeature([
PillowOrder
])
],


controllers:[
PillowOrdersController
],


providers:[
PillowOrdersService
],


exports:[
PillowOrdersService
]


})

export class PillowOrdersModule {}