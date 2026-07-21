import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';

import { FabricManagementService } from './fabric-management.service';

import { CreateFabricManagementDto } from './dto/create-fabric-management.dto';
import { UpdateFabricManagementDto } from './dto/update-fabric-management.dto';

@Controller('fabric-management')
export class FabricManagementController {
  constructor(
    private readonly service: FabricManagementService,
  ) {}

  @Post()
  create(
    @Body() dto: CreateFabricManagementDto,
  ) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateFabricManagementDto,
  ) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
  ) {
    return this.service.remove(+id);
  }
}