import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersRepository {
  private users = [
    {
      id: 1,

      email: 'marcelo@gmail.com',

      name: 'Marcelo Canda',

      password: '123456',

      address: 'Av. Siempre Viva 123',

      phone: '1234567890',

      //   country?: "Argentina" | undefined,

      //   city?: "Buenos Aires" | undefined
    },
  ];
  async getUsers() {
    return this.users;
  }
}
