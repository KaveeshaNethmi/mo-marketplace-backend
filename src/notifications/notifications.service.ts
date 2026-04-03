import { Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';
import serviceAccount from '../config/firebase.service-account.json';

@Injectable()
export class NotificationsService {
  constructor() {
    if (!admin.apps.length) {
      console.log('serviceAccount', serviceAccount);

      admin.initializeApp({
        credential: admin.credential.cert(
          serviceAccount as admin.ServiceAccount,
        ),
      });
    }
  }

  async sendPush(token: string, title: string, body: string) {
    if (!token) return;

    const message = {
      notification: { title, body },
      token,
    };

    try {
      await admin.messaging().send(message);
      console.log('Notification sent ✅');
    } catch (error) {
      console.error('FCM Error:', error);
    }
  }
}
