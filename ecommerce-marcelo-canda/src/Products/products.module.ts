import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/Product.entity';
import { ProductsDbService } from './productsDB.service';
import { Categories } from 'src/Category/entities/Category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product, Categories])],
  providers: [ProductsDbService],
  controllers: [ProductsController],
  exports: [ProductsDbService],
})
export class ProductsModule {}
