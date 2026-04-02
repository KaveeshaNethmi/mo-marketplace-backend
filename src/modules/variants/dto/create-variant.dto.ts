import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateVariantDto {
  @IsString()
  productId: string;

  @IsString()
  color: string;

  @IsString()
  size: string;

  @IsString()
  material: string;

  @IsNumber()
  @IsOptional()
  price_override?: number;

  @IsNumber()
  stock_quantity: number;

  @IsString()
  combination_key: string; // precomputed: e.g., red-M-cotton
}
