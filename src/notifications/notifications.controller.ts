import { Controller, Post, Body } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post('send')
  async sendNotification(
    @Body() body: { token: string; title: string; message: string },
  ) {
    await this.notificationsService.sendPush(
      body.token,
      body.title,
      body.message,
    );

    return { success: true };
  }
}
