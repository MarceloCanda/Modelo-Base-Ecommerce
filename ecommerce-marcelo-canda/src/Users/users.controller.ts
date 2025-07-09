import { Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getUsers() {
    return this.usersService.getUsers();
  }

  @Get(':id')
  getUserById() {
    return this.usersService.getUserById(1);
  }

  @Post()
  createUser() {
    return this.usersService.createUser({});
  }

  @Put(':id')
  updateUser() {
    return this.usersService.updateUser(1, {});
  }

  @Delete()
  deleteUser() {
    return this.usersService.deleteUser(1);
  }
}
