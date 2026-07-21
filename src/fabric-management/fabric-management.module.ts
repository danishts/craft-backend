import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FabricManagementController } from './fabric-management.controller';
import { FabricManagementService } from './fabric-management.service';

import { FabricManagement } from './entities/fabric-management.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      FabricManagement,
    ]),
  ],

  controllers: [
    FabricManagementController,
  ],

  providers: [
    FabricManagementService,
  ],

  exports: [
    FabricManagementService,
  ],
})
export class FabricManagementModule {}