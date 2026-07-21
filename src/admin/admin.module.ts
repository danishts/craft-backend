import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

import { Admin } from './entities/admin.entity';

import { AuthModule } from '../auth/auth.module';


@Module({

  imports:[

    TypeOrmModule.forFeature([Admin]),

    AuthModule,

  ],


  controllers:[

    AdminController

  ],


  providers:[

    AdminService

  ],


})

export class AdminModule {}