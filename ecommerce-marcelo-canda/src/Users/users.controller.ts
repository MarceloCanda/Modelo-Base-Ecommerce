import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/usersDTO';
import { AuthGuard } from 'src/Auth/auth.guard';
import { UsersDbService } from './usersDb.service';
import { Roles } from 'src/Auth/decorators/roles.decorators';
import { Role } from 'src/Auth/enum/roles.enum';
import { RolesGuard } from 'src/Auth/roles.guard';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly usersDbService: UsersDbService,
  ) {}

  @Get()
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  getUsers(@Query('page') page: string, @Query('limit') limit: string) {
    if (limit && page) {
      return this.usersService.getUsers(+page, +limit);
    }
    return this.usersDbService.getUsers();
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  getUserById(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersDbService.getUserById(id);
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  updateUser(@Body() user: CreateUserDto, @Param('id') id: string) {
    return this.usersDbService.updateUser(id, user);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deleteUser(@Param('id') id: string) {
    return this.usersDbService.deleteUser(id);
  }
}
