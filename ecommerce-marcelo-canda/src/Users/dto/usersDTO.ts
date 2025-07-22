import {
  IsString,
  IsNotEmpty,
  IsEmail,
  Length,
  Matches,
  IsNumber,
  IsEmpty,
} from 'class-validator';

import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Name is required.' })
  @IsString({ message: 'Name must be a string.' })
  @Length(3, 80, { message: 'Name must be between 3 and 80 characters long.' })
  @ApiProperty({
    description: "The user's name, must be at least 3 characters long.",
    example: 'Marcelo',
  })
  name: string;

  @IsNotEmpty({ message: 'Email is required.' })
  @IsEmail({}, { message: 'Email must be valid.' })
  @ApiProperty({
    description: "The user's email, must be a valid email address.",
    example: 'marcelocanda254@gmail.com',
  })
  email: string;

  @IsNotEmpty({ message: 'Password is required.' })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,15}$/,
    {
      message:
        'Password must be between 8 and 15 characters, include at least one uppercase letter, one lowercase letter, one number, and one special character (!@#$%^&*).',
    },
  )
  @ApiProperty({
    description: 'Password must meet security requirements.',
    example: 'Clave123!',
  })
  password: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'Confirm password must match the password.',
    example: 'Clave123!',
  })
  confirmPassword: string;

  @IsNotEmpty({ message: 'Address is required.' })
  @IsString({ message: 'Address must be a string.' })
  @Length(3, 80, {
    message: 'Address must be between 3 and 80 characters long.',
  })
  @ApiProperty({
    description: 'The address must have at least 3 characters.',
    example: 'calle falsa 123',
  })
  address: string;

  @IsNotEmpty({ message: 'Phone number is required.' })
  @Type(() => Number)
  @IsNumber({}, { message: 'Phone number must be a number.' })
  @ApiProperty({
    description: 'Phone number must be a number.',
    example: 1150572044,
  })
  phone: number;

  @IsNotEmpty({ message: 'Country is required.' })
  @IsString({ message: 'Country must be a string.' })
  @Length(5, 20, {
    message: 'Country must be between 5 and 20 characters long.',
  })
  @ApiProperty({
    description: 'The country must have at least 5 characters.',
    example: 'Argentina',
  })
  country: string;

  @IsNotEmpty({ message: 'City is required.' })
  @IsString({ message: 'City must be a string.' })
  @Length(5, 20, { message: 'City must be between 5 and 20 characters long.' })
  @ApiProperty({
    description: 'The city must have at least 5 characters.',
    example: 'Buenos Aires',
  })
  city: string;

  @IsEmpty()
  isAdmin?: boolean;
}
