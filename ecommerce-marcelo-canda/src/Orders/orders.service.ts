import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Order } from './entities/Order.entity';
import { OrderDetails } from '../OrderDetails/Order-details.entity';
import { Product } from '../Products/entities/Product.entity';
import { User } from '../Users/entities/User.entity';
import { CreateOrderDto } from './dto/order.DTO';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(OrderDetails)
    private readonly detailsRepo: Repository<OrderDetails>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async addOrder(dto: CreateOrderDto): Promise<Order> {
    const user = await this.userRepo.findOne({ where: { id: dto.userId } });
    if (!user) throw new NotFoundException('User not found');

    const productIds = dto.products.map((product) => product.id);
    const products = await this.productRepo.findBy({ id: In(productIds) });

    if (products.length !== productIds.length) {
      throw new BadRequestException('Some products not found or out of stock');
    }

    let total = 0;
    for (const product of products) {
      total += Number(product.price);
      product.stock -= 1;
      await this.productRepo.save(product);
    }

    const orderDetails = new OrderDetails();
    orderDetails.total = total;

    const savedOrderDetails = await this.detailsRepo.save(orderDetails);

    savedOrderDetails.products = products;

    await this.detailsRepo.save(savedOrderDetails);

    const order = this.orderRepo.create({
      user,
      orderDetails: savedOrderDetails,
    });

    return await this.orderRepo.save(order);
  }

  async getOrder(id: string): Promise<Order> {
    const order = await this.orderRepo.findOne({
      where: { id },
      relations: [
        'orderDetails',
        'orderDetails.products',
        'orderDetails.products.category',
      ],
    });

    if (!order) throw new NotFoundException('Order not found');

    return order;
  }
}
