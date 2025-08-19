import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CreateUserDto } from './dto/usersDTO';
import { AuthGuard } from 'src/Auth/auth.guard';
import { UsersDbService } from './usersDb.service';
import { Roles } from 'src/Auth/decorators/roles.decorators';
import { Role } from 'src/Auth/enum/roles.enum';
import { RolesGuard } from 'src/Auth/roles.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersDbService: UsersDbService) {}

  @Get()
  @ApiBearerAuth('jwt')
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  getUsers(@Query('page') page: string, @Query('limit') limit: string) {
    if (limit && page) {
      return this.usersDbService.getUsers(+page, +limit);
    }
    return this.usersDbService.getUsers();
  }

  @Get(':id')
  @Roles(Role.Admin)
  @ApiBearerAuth('jwt')
  @UseGuards(AuthGuard)
  getUserById(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersDbService.getUserById(id);
  }

  @Put(':id')
  @ApiBearerAuth('jwt')
  @UseGuards(AuthGuard)
  updateUser(@Body() user: CreateUserDto, @Param('id') id: string) {
    return this.usersDbService.updateUser(id, user);
  }

  @Delete(':id')
  @ApiBearerAuth('jwt')
  @UseGuards(AuthGuard)
  deleteUser(@Param('id') id: string) {
    return this.usersDbService.deleteUser(id);
  }
}
