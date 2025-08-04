/**
 * @format
 */

import 'react-native-gesture-handler';
import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
 
// import { initializeApp } from '@react-native-firebase/app';
// import {
//     getMessaging,
//     setBackgroundMessageHandler,
// } from '@react-native-firebase/messaging';
 
// const app = initializeApp();
// const messaging = getMessaging(app);
// setBackgroundMessageHandler(messaging, async remoteMessage => { });

AppRegistry.registerComponent(appName, () => App);
