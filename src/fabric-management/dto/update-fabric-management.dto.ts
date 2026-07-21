import { PartialType } from '@nestjs/mapped-types';

import { CreateFabricManagementDto } from './create-fabric-management.dto';


export class UpdateFabricManagementDto extends PartialType(
  CreateFabricManagementDto,
) {}