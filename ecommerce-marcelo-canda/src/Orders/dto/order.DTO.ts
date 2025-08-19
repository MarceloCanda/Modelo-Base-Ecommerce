import {
  IsUUID,
  IsNotEmpty,
  IsArray,
  ArrayMinSize,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { OrderProductDto } from './orderProduct.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({
    example: '7c82270d-11ca-41dd-97f5-4630d1556041',
    description: 'UUID of the user placing the order',
  })
  @IsNotEmpty({ message: 'User ID is required.' })
  @IsUUID('4', { message: 'User ID must be a valid UUID.' })
  userId: string;

  @ApiProperty({
    type: [OrderProductDto],
    example: [{ id: 'ba50ccc9-1c86-4756-ab86-3835d22c03ba' }],
    description: 'List of products to include in the order',
  })
  @IsArray({ message: 'Products must be an array.' })
  @ArrayMinSize(1, { message: 'The order must contain at least one product.' })
  @ValidateNested({ each: true })
  @Type(() => OrderProductDto)
  products: OrderProductDto[];
}
