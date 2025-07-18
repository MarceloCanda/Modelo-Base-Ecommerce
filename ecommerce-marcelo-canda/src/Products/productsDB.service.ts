import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/Product.entity';
import * as data from '../data.json';
import { Categories } from 'src/Category/entities/Category.entity';

@Injectable()
export class ProductsDbService {
  constructor(
    @InjectRepository(Product) private productsRepository: Repository<Product>,
    @InjectRepository(Categories)
    private categoriesRepository: Repository<Categories>,
  ) {}

  async seeder() {
    const categories = await this.categoriesRepository.find();
    const categoriesMap = new Map(
      categories.map((cat) => [cat.name.toLowerCase(), cat.id]),
    );

    const productsData = data.map((item) => {
      const categoryId = categoriesMap.get(item.category.toLowerCase());

      if (!categoryId) {
        throw new Error(
          `Categoría "${item.category}" no encontrada para el producto "${item.name}"`,
        );
      }
      return {
        name: item.name,
        description: item.description,
        price: item.price,
        stock: item.stock,
        categoryId: categoryId,
      };
    });
    await this.productsRepository.upsert(productsData, ['name']);
    return 'Products seeded successfully';
  }

  async getProducts(): Promise<Product[]> {
    return this.productsRepository.find();
  }

  async getProductById(id: string): Promise<Product | null> {
    return this.productsRepository.findOne({ where: { id } });
  }

  async saveProduct(product: Product) {
    return this.productsRepository.save(product);
  }

  async updateProduct(
    id: string,
    product: Partial<Product>,
  ): Promise<Product | null> {
    await this.productsRepository.update(id, product);
    return this.getProductById(id);
  }

  async deleteProduct(id: string): Promise<void> {
    await this.productsRepository.delete(id);
  }
}
