import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { ProductsRepository } from './products.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/Product.entity';
import { ProductsDbService } from './productsDB.service';
import { Categories } from 'src/Category/entities/Category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product, Categories])],
  providers: [ProductsService, ProductsDbService, ProductsRepository],
  controllers: [ProductsController],
  exports: [ProductsDbService],
})
export class ProductsModule {}
