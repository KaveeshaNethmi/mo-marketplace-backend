import { Product } from 'src/modules/products/entities/product.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Unique,
  CreateDateColumn,
} from 'typeorm';

@Entity('product_variants')
@Unique(['product', 'combination_key'])
export class ProductVariant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Product, (product) => product.variants, {
    onDelete: 'CASCADE',
  })
  product: Product;

  @Column()
  combination_key: string; // e.g., "red-M-cotton"

  @Column()
  color: string;

  @Column()
  size: string;

  @Column()
  material: string;

  @Column('decimal', { nullable: true })
  price_override: number;

  @Column('int')
  stock_quantity: number;

  @Column({ default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;
}
