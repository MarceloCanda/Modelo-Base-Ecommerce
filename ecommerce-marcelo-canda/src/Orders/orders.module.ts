import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { Order } from './entities/Order.entity';
import { OrderDetails } from '../OrderDetails/Order-details.entity';
import { User } from 'src/Users/entities/User.entity';
import { Product } from 'src/Products/entities/Product.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order, OrderDetails, User, Product])],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
//
