import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { AuthGuard } from 'src/Auth/auth.guard';
import { Product } from './entities/Product.entity';
import { CreateProductDto } from './dto/products.DTO';
import { ProductsDbService } from './productsDB.service';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
    private readonly productsDbService: ProductsDbService,
  ) {}

  @Get('seeder')
  seeder() {
    return this.productsDbService.seeder();
  }

  @Get()
  getProducts(@Query('page') page: string, @Query('limit') limit: string) {
    if (limit && page) {
      return this.productsService.getProducts(+page, +limit);
    }
    return this.productsDbService.getProducts();
  }

  @Get(':id')
  getProductById(@Param('id') id: string) {
    return this.productsDbService.getProductById(id);
  }

  @Post()
  @UseGuards(AuthGuard)
  createProduct(@Body() product: CreateProductDto) {
    return this.productsDbService.saveProduct(product);
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  updateProduct(@Body() product: Partial<Product>, @Param('id') id: string) {
    return this.productsDbService.updateProduct(id, product);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deleteProduct(@Param('id') id: string) {
    return this.productsDbService.deleteProduct(id);
  }
}
