import {
  IsOptional,
  IsNumberString,
  IsString,
  IsBooleanString,
} from 'class-validator';

export class QueryProductDto {
  @IsOptional()
  @IsNumberString()
  page?: string;

  @IsOptional()
  @IsNumberString()
  limit?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsBooleanString()
  is_active?: string;
}
