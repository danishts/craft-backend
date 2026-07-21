import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { OrderTracker } from './entities/order-tracker.entity';
import { CreateOrderTrackerDto } from './dto/create-order-tracker.dto';
import { UpdateOrderTrackerDto } from './dto/update-order-tracker.dto';


@Injectable()
export class OrderTrackerService {


constructor(
@InjectRepository(OrderTracker)
private repo: Repository<OrderTracker>
){}



create(data:CreateOrderTrackerDto){

return this.repo.save(data);

}



findAll(){

return this.repo.find();

}



findOne(id:number){

return this.repo.findOne({
where:{id}
});

}



update(id:number,data:UpdateOrderTrackerDto){

return this.repo.update(
id,
data
);

}



remove(id:number){

return this.repo.delete(id);

}


}