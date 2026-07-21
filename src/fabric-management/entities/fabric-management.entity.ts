import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('fabric_management')
export class FabricManagement {
  @PrimaryGeneratedColumn()
  'id': number;

  @Column()
  'fabricName': string;

  @Column()
  'materialType': string;

  @Column({
    default: 'Pending',
  })
  'currentStatus': string;

  @Column()
  'shipmentId': string;

  @Column()
  'furnitureType': string;

  @CreateDateColumn()
  'createdAt': Date;

  @UpdateDateColumn()
  'udatedAt': Date;
}