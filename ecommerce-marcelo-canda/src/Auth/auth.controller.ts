import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDTO } from './dto/login.DTO';
import { CreateUserDto } from 'src/Users/dto/usersDTO';
import { UsersDbService } from 'src/Users/usersDb.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signup(@Body() dto: CreateUserDto) {
    return await this.authService.signup(dto);
  }

  @Post('signin')
  async signIn(@Body() dto: LoginDTO) {
    return await this.authService.signIn(dto);
  }
}
