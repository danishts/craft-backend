import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('upholstery_quotes')
export class UpholsteryQuote {

  @PrimaryGeneratedColumn()
  'id': number;

  @Column()
  'clientName': string;

  @Column()
  'itemType': string;

  @Column({
    'default': 'Pending',
  })
  'currentStatus': string;

  @Column()
  'quotePriority': string;

  @Column()
  'deliveryDate': string;

  @CreateDateColumn()
  'createdAt': Date;

  @UpdateDateColumn()
  'updatedAt': Date;

}