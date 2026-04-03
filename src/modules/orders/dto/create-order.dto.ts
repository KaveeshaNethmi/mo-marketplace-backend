import {
  IsNotEmpty,
  IsArray,
  IsString,
  IsUUID,
  IsNumber,
  IsOptional,
} from 'class-validator';

export class OrderItemDto {
  @IsUUID()
  variantId: string;

  @IsNumber()
  quantity: number;
}

export class CreateOrderDto {
  @IsUUID()
  userId: string;

  @IsString()
  @IsNotEmpty()
  idempotencyKey: string;

  @IsArray()
  items: OrderItemDto[];

  @IsOptional()
  @IsString()
  fcmToken?: string;
}
