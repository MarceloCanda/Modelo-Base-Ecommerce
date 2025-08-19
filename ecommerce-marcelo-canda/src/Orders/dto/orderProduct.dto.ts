import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsOptional, IsInt, Min } from 'class-validator';

export class OrderProductDto {
  @ApiProperty({
    example: 'ba50ccc9-1c86-4756-ab86-3835d22c03ba',
    description: 'ID of the product to include in the order',
  })
  @IsUUID('4', { message: 'El ID del producto debe ser un UUID válido.' })
  id: string;

  @IsOptional()
  @IsInt({ message: 'La cantidad debe ser un número entero.' })
  @Min(1, { message: 'La cantidad debe ser al menos 1.' })
  quantity?: number;
}
