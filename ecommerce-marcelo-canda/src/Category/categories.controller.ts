import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CreateCategoryDto } from './dto/CreateCategory.DTO';
import { Roles } from 'src/Auth/decorators/roles.decorators';
import { Role } from 'src/Auth/enum/roles.enum';
import { AuthGuard } from 'src/Auth/auth.guard';
import { RolesGuard } from 'src/Auth/roles.guard';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get('seeder')
  seeder() {
    return this.categoriesService.seeder();
  }

  @Get()
  getCategories() {
    return this.categoriesService.getCategories();
  }

  @Post()
  @ApiBearerAuth('jwt')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.Admin)
  createCategory(@Body() category: CreateCategoryDto) {
    return this.categoriesService.saveCategories(category);
  }
}
