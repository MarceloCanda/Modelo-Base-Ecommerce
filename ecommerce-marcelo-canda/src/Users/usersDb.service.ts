import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/User.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersDbService {
  constructor(
    @InjectRepository(User) private usersRepository: Repository<User>,
  ) {}

  async getUsers(page: number = 1, limit: number = 5): Promise<User[]> {
    let users = await this.usersRepository.find({
      select: [
        'id',
        'email',
        'name',
        'address',
        'phone',
        'country',
        'city',
        'createdAt',
      ],
      relations: ['orders'],
    });
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    return (users = users.slice(startIndex, endIndex));
  }

  async getUserById(id: string): Promise<any> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: ['orders'],
    });

    if (!user) return null;

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      address: user.address,
      phone: user.phone,
      country: user.country,
      city: user.city,
      orders:
        user.orders?.map((order) => ({
          id: order.id,
          date: order.date,
        })) || [],
    };
  }

  async saveUser(user: User) {
    const newUser = this.usersRepository.create(user);
    return await this.usersRepository.save(newUser);
  }

  async updateUser(id: string, user: Partial<User>): Promise<User | null> {
    await this.usersRepository.update(id, user);
    return this.getUserById(id);
  }

  async deleteUser(id: string): Promise<void> {
    await this.usersRepository.delete(id);
  }

  async getUsersByEmail(email: string) {
    return this.usersRepository.findOne({ where: { email } });
  }
}
