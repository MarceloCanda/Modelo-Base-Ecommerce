import { Injectable } from '@nestjs/common';
import * as data from '../data.json';
import { InjectRepository } from '@nestjs/typeorm';
import { Categories } from './entities/Category.entity';
import { Repository } from 'typeorm';
import { CreateCategoryDto } from './dto/CreateCategory.DTO';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Categories)
    private readonly categoriesRepository: Repository<Categories>,
  ) {}
  async seeder() {
    const categories = new Set(data.map((item) => item.category));
    const categoriesArray = Array.from(categories);
    const categoriesData = categoriesArray.map((category) => ({
      name: category,
    }));

    await this.categoriesRepository.upsert(categoriesData, ['name']);

    return 'Categories seeded successfully';
  }

  async getCategories() {
    return this.categoriesRepository.find();
  }

  async saveCategories(category: Categories) {
    return this.categoriesRepository.save(category);
  }
}
