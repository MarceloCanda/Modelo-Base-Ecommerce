import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';

import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/User.entity';
import { UsersDbService } from './usersDb.service';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersDbService],
  controllers: [UsersController],
  exports: [UsersDbService],
})
export class UsersModule {}
