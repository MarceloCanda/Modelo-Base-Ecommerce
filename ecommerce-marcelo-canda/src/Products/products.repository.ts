import { Injectable } from '@nestjs/common';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: boolean;
  imgUrl: string;
}

@Injectable()
export class ProductsRepository {
  private products = [
    {
      id: 1,
      name: 'Shampoo Nutritivo',
      description:
        'Shampoo con ingredientes naturales para todo tipo de cabello.',
      price: 100,
      stock: true,
      imgUrl: 'https://example.com/img/shampoo.jpg',
    },
    {
      id: 2,
      name: 'Cera para Cabello',
      description: 'Cera moldeadora con efecto mate y larga duración.',
      price: 150,
      stock: true,
      imgUrl: 'https://example.com/img/cera.jpg',
    },
    {
      id: 3,
      name: 'Peine de Madera',
      description: 'Peine antiestático hecho con madera natural.',
      price: 80,
      stock: false,
      imgUrl: 'https://example.com/img/peine.jpg',
    },
    {
      id: 4,
      name: 'Aceite para Barba',
      description: 'Aceite hidratante para barba con aroma a sándalo.',
      price: 120,
      stock: true,
      imgUrl: 'https://example.com/img/aceite-barba.jpg',
    },
    {
      id: 5,
      name: 'After Shave',
      description: 'Loción refrescante post afeitado con aloe vera.',
      price: 90,
      stock: false,
      imgUrl: 'https://example.com/img/aftershave.jpg',
    },
  ];

  async getProducts() {
    return this.products;
  }

  async getProductById(id: number) {
    return this.products.find((product) => product.id === id);
  }

  async createProduct(product: any) {
    this.products.push(product);
    return product;
  }

  async updateProduct(id: number, product: any) {
    const index = this.products.findIndex((p) => p.id === id);
    if (index !== -1) {
      this.products[index] = { ...this.products[index], ...product };
      return this.products[index];
    }
    return null;
  }

  async deleteProduct(id: number) {
    const index = this.products.findIndex((product) => product.id === id);
    if (index !== -1) {
      this.products.splice(index, 1);
      return { message: 'Product deleted successfully' };
    }
    return { message: 'Product not found' };
  }
}
