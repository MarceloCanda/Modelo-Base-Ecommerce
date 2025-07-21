import { IsUUID, IsOptional, IsInt, Min } from 'class-validator';

export class OrderProductDto {
  @IsUUID('4', { message: 'El ID del producto debe ser un UUID válido.' })
  id: string;

  @IsOptional()
  @IsInt({ message: 'La cantidad debe ser un número entero.' })
  @Min(1, { message: 'La cantidad debe ser al menos 1.' })
  quantity?: number;
}
