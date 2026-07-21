import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';

import { OrderTrackerService } from './order-tracker.service';


@Controller('order-tracker')
export class OrderTrackerController {


constructor(
private service:OrderTrackerService
){}



@Post()
create(@Body() body:any){

return this.service.create(body);

}



@Get()
findAll(){

return this.service.findAll();

}



@Get(':id')
findOne(
@Param('id') id:number
){

return this.service.findOne(id);

}



@Patch(':id')
update(
@Param('id') id:number,
@Body() body:any
){

return this.service.update(id,body);

}



@Delete(':id')
remove(
@Param('id') id:number
){

return this.service.remove(id);

}


}