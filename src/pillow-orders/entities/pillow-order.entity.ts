import { 
Entity,
PrimaryGeneratedColumn,
Column,
CreateDateColumn,
UpdateDateColumn
} from 'typeorm';



@Entity('pillow_orders')
export class PillowOrder {



@PrimaryGeneratedColumn()
'id':number;



@Column()
'customer':string;



@Column()
'pillow':string;



@Column({
default:'Pending'
})
'status':string;



@Column()
'fabric':string;



@Column()
'date':string;



@CreateDateColumn()
'createdAt':Date;



@UpdateDateColumn()
'updatedAt':Date;


}