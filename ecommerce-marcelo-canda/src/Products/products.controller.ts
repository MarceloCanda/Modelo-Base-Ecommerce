import { Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getProducts() {
    return this.productsService.getProducts();
  }

  @Get(':id')
  getProductById() {
    return this.productsService.getProductById(1);
  }

  @Post()
  createProduct() {
    return this.productsService.createProduct({});
  }

  @Put(':id')
  updateProduct() {
    return this.productsService.updateProduct(1, {});
  }

  @Delete(':id')
  deleteProduct() {
    return this.productsService.deleteProduct(1);
  }
}
