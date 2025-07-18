import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/usersDTO';

export interface User {
  id: number;
  email: string;
  name: string;
  password: string;
  address: string;
  phone: string;
  country?: string;
  city?: string;
}

@Injectable()
export class UsersRepository {
  private users: User[] = [
    {
      id: 1,
      email: 'marcelo@gmail.com',
      name: 'Marcelo Canda',
      password: '123456',
      address: 'Av. Siempre Viva 123',
      phone: '1234567890',
      country: 'Argentina',
      city: 'Buenos Aires',
    },
    {
      id: 2,
      email: 'ana@example.com',
      name: 'Ana Torres',
      password: 'abcdef',
      address: 'Calle Falsa 456',
      phone: '0987654321',
      country: 'Argentina',
      city: 'Córdoba',
    },
    {
      id: 3,
      email: 'luis@example.com',
      name: 'Luis Pérez',
      password: 'qwerty',
      address: 'Av. Libertador 789',
      phone: '1122334455',
      country: 'Argentina',
      city: 'Rosario',
    },
    {
      id: 4,
      email: 'carla@example.com',
      name: 'Carla Fernández',
      password: 'pass1234',
      address: 'San Martín 321',
      phone: '2233445566',
      country: 'Argentina',
      city: 'Mendoza',
    },
    {
      id: 5,
      email: 'diego@example.com',
      name: 'Diego López',
      password: 'contraseña',
      address: 'Mitre 654',
      phone: '3344556677',
      country: 'Argentina',
      city: 'La Plata',
    },
  ];

  async getUsers() {
    return this.users;
  }

  async getUserById(id: number) {
    return this.users.find((user) => user.id === id);
  }

  async createUser(user: CreateUserDto) {
    const newUser: User = {
      id: this.users[this.users.length - 1].id + 1,
      ...user,
    };

    this.users.push(newUser);

    return newUser;
  }

  async updateUser(id: number, user: Partial<User>) {
    const index = this.users.findIndex((user) => user.id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...user };
      return this.users[index];
    }
    return { message: 'User not found' };
  }

  async deleteUser(id: number) {
    const index = this.users.findIndex((user) => user.id === id);
    if (index !== -1) {
      this.users.splice(index, 1);
      return { message: 'User deleted successfully' };
    }
    return { message: 'User not found' };
  }
}
