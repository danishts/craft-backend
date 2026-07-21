import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OrderTracker } from './entities/order-tracker.entity';

import { OrderTrackerController } from './order-tracker.controller';

import { OrderTrackerService } from './order-tracker.service';



@Module({

imports:[
TypeOrmModule.forFeature([OrderTracker])
],


controllers:[
OrderTrackerController
],


providers:[
OrderTrackerService
]


})

export class OrderTrackerModule {}