import {
Controller,
Get,
Post,
Body,
Param,
Patch,
Delete
} from '@nestjs/common';


import { PillowOrdersService } from './pillow-orders.service';


import { CreatePillowOrderDto } from './dto/create-pillow-order.dto';

import { UpdatePillowOrderDto } from './dto/update-pillow-order.dto';



@Controller('pillow-orders')
export class PillowOrdersController {



constructor(
private readonly service:PillowOrdersService
){}




@Post()
create(
@Body() dto:CreatePillowOrderDto
){

return this.service.create(dto);

}





@Get()
findAll(){

return this.service.findAll();

}




@Get(':id')
findOne(
@Param('id') id:string
){

return this.service.findOne(+id);

}





@Patch(':id')
update(
@Param('id') id:string,
@Body() dto:UpdatePillowOrderDto
){

return this.service.update(+id,dto);

}





@Delete(':id')
remove(
@Param('id') id:string
){

return this.service.remove(+id);

}


}