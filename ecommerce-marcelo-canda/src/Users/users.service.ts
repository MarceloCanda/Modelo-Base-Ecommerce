import { Injectable } from '@nestjs/common';
import { User, UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/usersDTO';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async getUsers(page: number = 1, limit: number = 5) {
    let users = await this.usersRepository.getUsers();

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    return (users = users.slice(startIndex, endIndex));
  }

  getUserById(id: number) {
    return this.usersRepository.getUserById(id);
  }

  createUser(user: CreateUserDto) {
    return this.usersRepository.createUser(user);
  }

  updateUser(id: number, user: Partial<User>) {
    return this.usersRepository.updateUser(id, user);
  }

  deleteUser(id: number) {
    return this.usersRepository.deleteUser(id);
  }
}
