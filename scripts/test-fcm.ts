import * as admin from 'firebase-admin';
import * as serviceAccount from '../src/config/firebase.service-account.json';

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
  });
}

async function test() {
  try {
    const res = await admin.messaging().send({
      token: 'FIREBASE_TOKEN',
      notification: {
        title: 'Test Notification',
        body: 'It works 🚀',
      },
    });

    console.log('✅ Sent:', res);
  } catch (err) {
    console.error('❌ Error:', err);
  }
}

test();
