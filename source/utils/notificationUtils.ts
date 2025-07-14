import { getApp } from '@react-native-firebase/app';
// import  { FirebaseMessagingTypes,getMessaging } from '@react-native-firebase/messaging';
import {
  getMessaging,
  getToken,
  onMessage,
  deleteToken,
  AuthorizationStatus,
} from '@react-native-firebase/messaging';
import notifee, { AndroidImportance, AndroidVisibility, EventType } from '@notifee/react-native';
import { Alert,Platform,PermissionsAndroid } from 'react-native';
import storage from './storageUtils';

const app = getApp();
const messaging = getMessaging(app);

export const requestUserPermission = async (): Promise<void> => {
    const authStatus = await messaging?.requestPermission();

    const enabled =
    Platform.OS=="ios"?
        authStatus === AuthorizationStatus.AUTHORIZED ||
        authStatus === AuthorizationStatus.PROVISIONAL: PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);

    if (enabled) {
        console.log('Authorization status:', authStatus);
        await getFCMToken();
    }
}

const getFCMToken = async (): Promise<void> => {
    // const [postData, { isLoading: isPosting, error: postError }] = useSetFcmTokenMutation();

    let fcmtoken = await storage.getItem("fcmtoken");
    // console.log(fcmtoken, "old token");
    if (!fcmtoken) {
        try {
            const newToken = await messaging.getToken();
    console.log(newToken, "new token");            
            if (newToken) {
                await storage.setItem("fcmtoken", newToken);                
            }
        } catch (error) {
            console.log(error, "error in fcmtoken");
        }
    }
}

export const notificationListener = async (): Promise<void> => {
    // onNotificationOpenedApp: When the application is running but in the background.
    messaging.onNotificationOpenedApp(remoteMessage => {
        console.log("Notification caused app to open from background status.", remoteMessage);
    });

    // Check whether an initial notification is available
    messaging.setBackgroundMessageHandler(async remoteMessage => {
        console.log('Message handled in the background!', remoteMessage);
        // Handle your message here
    });

    const initialNotification = await messaging.getInitialNotification();
    if (initialNotification) {
        console.log("Notification caused app to open from kill status.", initialNotification);
    }

    messaging.onMessage(async remoteMessage => {
      console.log("A new FCM message arrived!", remoteMessage);      
      if (remoteMessage) {        
        const channelId = await notifee.createChannel({
            id: 'default',
            name: 'Default Channel',
            importance: AndroidImportance.HIGH,
            visibility: AndroidVisibility.PUBLIC,
            sound: 'default',
        });
  
        await notifee.displayNotification({
            title: remoteMessage.notification?.title ?? 'Notification',
            body: remoteMessage.notification?.body ?? 'You have a new message.',
            android: {
              channelId,
              smallIcon: 'ic_launcher',
              pressAction: {
                id: 'default',
              },
              actions: [
                {
                  title: 'Open App',
                  pressAction: {id: 'open_app'},
                },
                {
                  title: 'Dismiss',
                  pressAction: {id: 'dismiss'},
                },
              ],
            },
        });
          
      } else {
        console.log("No new message in foreground.");
      }
  });
  
}