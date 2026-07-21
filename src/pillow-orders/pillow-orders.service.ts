import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { PillowOrder } from './entities/pillow-order.entity';

import { CreatePillowOrderDto } from './dto/create-pillow-order.dto';
import { UpdatePillowOrderDto } from './dto/update-pillow-order.dto';



@Injectable()
export class PillowOrdersService {



constructor(
@InjectRepository(PillowOrder)
private pillowRepository:Repository<PillowOrder>
){}




create(dto:CreatePillowOrderDto){

return this.pillowRepository.save(dto);

}




findAll(){

return this.pillowRepository.find({
order:{
id:'DESC'
}
});

}




findOne(id:number){

return this.pillowRepository.findOne({
where:{id}
});

}




async update(
id:number,
dto:UpdatePillowOrderDto
){

await this.pillowRepository.update(
id,
dto
);


return this.findOne(id);

}




remove(id:number){

return this.pillowRepository.delete(id);

}


}