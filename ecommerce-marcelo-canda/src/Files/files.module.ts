import { Module } from '@nestjs/common';
import { filesController } from './files.controller';
import { FilesService } from './files.service';
import { CloudinaryConfig } from 'src/config/cloudinary';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from 'src/Products/entities/Product.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  providers: [CloudinaryConfig, FilesService],
  controllers: [filesController],
})
export class FilesModule {}
