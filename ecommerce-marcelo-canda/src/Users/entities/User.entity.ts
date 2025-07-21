import { Order } from 'src/Orders/entities/Order.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 50, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 100 })
  password: string;

  @Column({ type: 'text' })
  address: string;

  @Column({ type: 'int' })
  phone: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  country?: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  city?: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt?: Date;

  @Column({ default: false })
  isAdmin?: boolean;

  @OneToMany(() => Order, (order) => order.user)
  orders?: Order[];
}
