import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductVariant } from './entities/variant.entity';
import { VariantsService } from './variants.service';
import { VariantsController } from './variants.controller';
import { Product } from '../products/entities/product.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProductVariant, Product])],
  controllers: [VariantsController],
  providers: [VariantsService],
})
export class VariantsModule {}
