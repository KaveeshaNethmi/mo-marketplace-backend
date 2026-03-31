import { Module } from '@nestjs/common';
import { ProductsModule } from './modules/products/products.module';
import { VariantsModule } from './modules/variants/variants.module';

@Module({
  imports: [ProductsModule, VariantsModule],
})
export class AppModule {}
