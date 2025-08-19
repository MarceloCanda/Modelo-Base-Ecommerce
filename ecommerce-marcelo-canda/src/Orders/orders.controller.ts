import { Controller, Post, Body, Get, Param, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/order.DTO';
import { AuthGuard } from 'src/Auth/auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiBearerAuth('jwt')
  @UseGuards(AuthGuard)
  create(@Body() dto: CreateOrderDto) {
    return this.ordersService.addOrder(dto);
  }

  @Get(':id')
  @ApiBearerAuth('jwt')
  @UseGuards(AuthGuard)
  findOne(@Param('id') id: string) {
    return this.ordersService.getOrder(id);
  }
}
