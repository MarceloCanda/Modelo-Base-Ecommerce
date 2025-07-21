import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/Users/entities/User.entity';
import { UsersDbService } from 'src/Users/usersDb.service';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [AuthService, UsersDbService],
  controllers: [AuthController],
})
export class AuthModule {}
