import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { FabricManagement } from './entities/fabric-management.entity';

import { CreateFabricManagementDto } from './dto/create-fabric-management.dto';
import { UpdateFabricManagementDto } from './dto/update-fabric-management.dto';

@Injectable()
export class FabricManagementService {
  constructor(
    @InjectRepository(FabricManagement)
    private fabricRepository: Repository<FabricManagement>,
  ) {}

  create(dto: CreateFabricManagementDto) {
    return this.fabricRepository.save(dto);
  }

  findAll() {
    return this.fabricRepository.find({
      order: {
        id: 'DESC',
      },
    });
  }

  findOne(id: number) {
    return this.fabricRepository.findOne({
      where: { id },
    });
  }

  async update(
    id: number,
    dto: UpdateFabricManagementDto,
  ) {
    await this.fabricRepository.update(id, dto);

    return this.findOne(id);
  }

  remove(id: number) {
    return this.fabricRepository.delete(id);
  }
}