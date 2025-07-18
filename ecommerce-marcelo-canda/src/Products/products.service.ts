import { Injectable } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { CreateProductDto } from './dto/products.DTO';

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  async getProducts(page: number = 1, limit: number = 5) {
    let products = await this.productsRepository.getProducts();

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    return products.slice(startIndex, endIndex);
  }

  getProductById(id: number) {
    return this.productsRepository.getProductById(id);
  }

  createProduct(product: CreateProductDto) {
    return this.productsRepository.createProduct(product);
  }

  updateProduct(id: number, product: Partial<CreateProductDto>) {
    return this.productsRepository.updateProduct(id, product);
  }

  deleteProduct(id: number) {
    return this.productsRepository.deleteProduct(id);
  }
}
