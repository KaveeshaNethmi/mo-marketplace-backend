import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { ProductVariant } from '../variants/entities/variant.entity';
import { NotificationsService } from 'src/notifications/notifications.service';

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem) private orderItemRepo: Repository<OrderItem>,
    @InjectRepository(ProductVariant)
    private variantRepo: Repository<ProductVariant>,
    private notificationsService: NotificationsService,
  ) {}

  async create(dto: CreateOrderDto): Promise<Order> {
    // Check if order with same idempotencyKey exists
    const existing = await this.orderRepo.findOne({
      where: { idempotencyKey: dto.idempotencyKey },
    });
    if (existing) {
      this.logger.warn(
        `Duplicate order attempt with key: ${dto.idempotencyKey}`,
      );
      return existing; // return existing order instead of creating new
    }

    // Validate user
    if (!dto.userId) {
      throw new BadRequestException('User ID is required');
    }

    // Create order
    const order = this.orderRepo.create({
      userId: dto.userId,
      idempotencyKey: dto.idempotencyKey,
      status: 'pending',
      fcmToken: dto.fcmToken,
    });

    // Process items
    const orderItems: OrderItem[] = [];
    let totalAmount = 0;
    for (const itemDto of dto.items) {
      const variant = await this.variantRepo.findOne({
        where: { id: itemDto.variantId },
        relations: ['product'],
      });
      if (!variant)
        throw new BadRequestException(
          `Variant not found: ${itemDto.variantId}`,
        );
      if (variant.stock_quantity < itemDto.quantity) {
        throw new BadRequestException(
          `Not enough stock for variant ${variant.id}`,
        );
      }

      const unitPrice = variant.price_override ?? variant.product.base_price;
      const price = Number(unitPrice);
      totalAmount += price * itemDto.quantity;

      const orderItem = this.orderItemRepo.create({
        variant,
        quantity: itemDto.quantity,
        unitPrice,
      });
      orderItems.push(orderItem);

      // Optionally decrease stock
      variant.stock_quantity -= itemDto.quantity;
      await this.variantRepo.save(variant);
    }

    order.totalAmount = totalAmount;
    order.items = orderItems;

    const saved = await this.orderRepo.save(order);
    this.logger.log(`Order created: ${saved.id}`);
    console.log('fcmToken', saved.fcmToken);

    // Send notification
    await this.notificationsService.sendPush(
      saved.fcmToken,
      'Order Created',
      `Your order ${saved.id} has been placed successfully`,
    );

    return saved;
  }
}
