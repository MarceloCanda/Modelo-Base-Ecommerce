import { IsEmail, IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDTO {
  @IsEmail({}, { message: 'Email must be a valid email address.' })
  @IsNotEmpty({ message: 'Email is required.' })
  @ApiProperty({
    description: 'User email address. Must be a valid email.',
    example: 'marcelocanda254@gmail.com',
  })
  email: string;

  @IsString({ message: 'Password must be a string.' })
  @IsNotEmpty({ message: 'Password is required.' })
  @ApiProperty({
    description: 'User password.',
    example: 'Mariopack123!',
  })
  password: string;
}
