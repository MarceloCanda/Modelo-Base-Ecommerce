import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { User } from 'src/Users/entities/User.entity';
import { JwtService } from '@nestjs/jwt';
import { LoginDTO } from './dto/login.DTO';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from 'src/Users/dto/usersDTO';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from './enum/roles.enum';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async signup(dto: CreateUserDto) {
    const { password, confirmPassword, email, ...rest } = dto;

    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }

    const existingUser = await this.usersRepository.findOne({
      where: { email },
    });
    if (existingUser) {
      throw new BadRequestException('Email already exist');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await this.usersRepository.save({
      email,
      password: hashedPassword,
      ...rest,
    });

    const { password: _, ...safeUser } = newUser;
    return safeUser;
  }

  async signIn(dto: LoginDTO) {
    const { email, password } = dto;

    if (!dto.email || !dto.password) {
      throw new UnauthorizedException('Email o password incorrectos');
    }

    const user = await this.usersRepository.findOne({ where: { email } });

    if (!user) {
      throw new UnauthorizedException('Email o password incorrectos');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Email o password incorrectos');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      roles: [user.isAdmin ? Role.Admin : Role.User],
    };
    const accessToken = this.jwtService.sign(payload);

    const { password: _, ...safeUser } = user;

    return { user: safeUser, accessToken };
  }
}
