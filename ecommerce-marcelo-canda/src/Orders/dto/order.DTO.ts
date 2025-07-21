// src/orders/dto/create-order.dto.ts
import {
  IsUUID,
  IsNotEmpty,
  IsArray,
  ArrayMinSize,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { OrderProductDto } from './orderProduct.dto';

export class CreateOrderDto {
  @IsNotEmpty({ message: 'El ID de usuario es obligatorio.' })
  @IsUUID('4', { message: 'El ID de usuario debe ser un UUID válido.' })
  userId: string;

  @IsArray({ message: 'La lista de productos debe ser un arreglo.' })
  @ArrayMinSize(1, { message: 'La orden debe contener al menos un producto.' })
  @ValidateNested({ each: true })
  @Type(() => OrderProductDto)
  products: OrderProductDto[];
}
