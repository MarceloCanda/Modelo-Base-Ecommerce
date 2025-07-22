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
import { Roles } from 'src/Auth/decorators/roles.decorators';
import { Role } from 'src/Auth/enum/roles.enum';
import { RolesGuard } from 'src/Auth/roles.guard';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Products')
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
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  createProduct(@Body() product: CreateProductDto) {
    return this.productsDbService.saveProduct(product);
  }

  @Put(':id')
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  updateProduct(@Body() product: Partial<Product>, @Param('id') id: string) {
    return this.productsDbService.updateProduct(id, product);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deleteProduct(@Param('id') id: string) {
    return this.productsDbService.deleteProduct(id);
  }
}
