import { PermissionsAndroid, Platform, Alert } from 'react-native';
import notifee, {
  AndroidImportance,
  AndroidVisibility,
  EventType,
} from '@notifee/react-native';
import {
  getApp,
  FirebaseApp,
} from '@react-native-firebase/app';
import {
  getMessaging,
  getToken,
  onMessage,
  deleteToken,
  AuthorizationStatus,
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';

import storage from './storageUtils';
import { ensureFirebaseInitialized } from './firebaseInit';

let messagingInstance: FirebaseMessagingTypes.Module | null = null;

// ✅ Lazy initialization wrapper
const getMessagingInstance = async (): Promise<FirebaseMessagingTypes.Module> => {
  if (!messagingInstance) {
    await ensureFirebaseInitialized(); // Wait for Firebase to be ready
    const app: FirebaseApp = getApp();
    messagingInstance = getMessaging(app);
  }
  return messagingInstance;
};

export const requestUserPermission = async (): Promise<void> => {
  const messaging = await getMessagingInstance();

  let permissionGranted: boolean | AuthorizationStatus = false;

  if (Platform.OS === 'ios') {
    const authStatus = await messaging.requestPermission();
    permissionGranted =
      authStatus === AuthorizationStatus.AUTHORIZED ||
      authStatus === AuthorizationStatus.PROVISIONAL;
  } else {
    const androidPermission = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
    );
    permissionGranted = androidPermission === PermissionsAndroid.RESULTS.GRANTED;
  }

  if (permissionGranted) {
    console.log('✅ Notification permission granted');
    await getFCMToken();
  } else {
    console.log('❌ Notification permission denied');
  }
};

const getFCMToken = async (): Promise<void> => {
  const messaging = await getMessagingInstance();
  const existingToken = await storage.getItem('fcmtoken');

  if (!existingToken) {
    try {
      const newToken = await messaging.getToken();
      console.log('🎯 New FCM Token:', newToken);

      if (newToken) {
        await storage.setItem('fcmtoken', newToken);
      }
    } catch (error) {
      console.error('🚫 Error getting FCM token:', error);
    }
  }
};

export const notificationListener = async (): Promise<void> => {
  const messaging = await getMessagingInstance();

  // App opened from background
  messaging.onNotificationOpenedApp(remoteMessage => {
    console.log('🔁 App opened from background via notification:', remoteMessage);
  });

  // App opened from quit state
  const initialNotification = await messaging.getInitialNotification();
  if (initialNotification) {
    console.log('🚀 App opened from quit state via notification:', initialNotification);
  }

  // Foreground message
  messaging.onMessage(async remoteMessage => {
    console.log('📩 Foreground FCM message:', remoteMessage);

    if (remoteMessage?.notification) {
      const channelId = await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH,
        visibility: AndroidVisibility.PUBLIC,
        sound: 'default',
      });

      await notifee.displayNotification({
        title: remoteMessage.notification.title ?? 'Notification',
        body: remoteMessage.notification.body ?? 'You have a new message.',
        android: {
          channelId,
          smallIcon: 'ic_launcher',
          pressAction: { id: 'default' },
          actions: [
            { title: 'Open App', pressAction: { id: 'open_app' } },
            { title: 'Dismiss', pressAction: { id: 'dismiss' } },
          ],
        },
      });
    }
  });

  // Background message handler is already set in index.js
};
