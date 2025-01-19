import messaging from '@react-native-firebase/messaging';

import { Alert,Platform,PermissionsAndroid } from 'react-native';
import storage from './storageUtils';
// import PushNotification from 'react-native-push-notification';

// const isPermitted=()=>{
//     const authStatus = await messaging().requestPermission();

//    if(Platform.OS=="android"){

//    }
//    return authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
//    authStatus === messaging.AuthorizationStatus.PROVISIONAL;
// }
export const requestUserPermission = async (): Promise<void> => {
    const authStatus = await messaging().requestPermission();

    const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
        console.log('Authorization status:', authStatus);
        await getFCMToken();
    }
}

const getFCMToken = async (): Promise<void> => {
    // const [postData, { isLoading: isPosting, error: postError }] = useSetFcmTokenMutation();

    let fcmtoken = await storage.getItem("fcmtoken");
    console.log(fcmtoken, "old token");
    if (!fcmtoken) {
        try {
            const newToken = await messaging().getToken();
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
    messaging().onNotificationOpenedApp(remoteMessage => {
        console.log("Notification caused app to open from background status.", remoteMessage);
    });

    // Check whether an initial notification is available
    messaging().setBackgroundMessageHandler(async remoteMessage => {
        console.log('Message handled in the background!', remoteMessage);
        // Handle your message here
    });

    const initialNotification = await messaging().getInitialNotification();
    if (initialNotification) {
        console.log("Notification caused app to open from kill status.", initialNotification);
    }

    messaging().onMessage(async remoteMessage => {
        console.log("here is message",remoteMessage);
        
        Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
    });
}