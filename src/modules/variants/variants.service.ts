import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductVariant } from './entities/variant.entity';
import { CreateVariantDto } from './dto/create-variant.dto';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class VariantsService {
  constructor(
    @InjectRepository(ProductVariant)
    private variantRepo: Repository<ProductVariant>,
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
  ) {}

  async create(dto: CreateVariantDto) {
    const product = await this.productRepo.findOne({
      where: { id: dto.productId },
    });
    console.log('product', product);

    if (!product) throw new BadRequestException('Product not found');

    const variant = this.variantRepo.create({
      ...dto,
      product,
    });
    console.log('variant', variant);

    try {
      return await this.variantRepo.save(variant);
    } catch (err: unknown) {
      if ((err as { code?: string })?.code === '23505') {
        throw new BadRequestException('Duplicate variant combination');
      }
      throw err;
    }
  }

  findAll() {
    return this.variantRepo.find({ relations: ['product'] });
  }
}
