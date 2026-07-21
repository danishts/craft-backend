import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class OrderTracker {

  @PrimaryGeneratedColumn()
  'id': number;

  @Column()
  'customer': string;

  @Column()
  'projectCategory': string;

  @Column()
  'quoteId': string;

  @Column({
    default: "Pending"
  })
  'currentProgress': string;

  @Column()
  'status': string;

  @Column({ nullable: true })
  'email': string;

  @Column({ nullable: true })
  'phone': string;

  @Column({ nullable: true })
  'address': string;

  @Column({ nullable: true })
  'fabricName': string;

  @Column({ nullable: true })
  'materialType': string;

  @Column({ nullable: true })
  'shipmentId': string;

  @Column({ nullable: true })
  'furnitureType': string;

}