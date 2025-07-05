import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsRepository {
  private products = [
    {
      id: 1,

      name: 'string',

      description: 'string',

      price: 100,

      stock: true,

      imgUrl: 'string',
    },
  ];
  async getProducts() {
    return this.products;
  }
}
