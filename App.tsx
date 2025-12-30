import React, { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './source/navigation';
import Toast from 'react-native-toast-message';
import OfflinePopup from './source/components/offlinePopup';
import { requestUserPermission, notificationListener } from './source/utils/notificationUtils';
import { ensureFirebaseInitialized } from './source/utils/firebaseInit';
import { LogBox, View, Text } from 'react-native';
import Orientation from 'react-native-orientation-locker';
import { Platform, Dimensions } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

// Determine if it's iPhone
const isIPhone = () => {
  const { height, width } = Dimensions.get('window');
  return Platform.OS === 'ios' && (height < 1024 && width < 1024);
};
LogBox.ignoreAllLogs();

const App: React.FC = () => {
  const [firebaseReady, setFirebaseReady] = useState(false);

  useEffect(() => {    
    if (isIPhone()|| Platform.OS === 'android') {
      Orientation.lockToPortrait(); // Lock only on iPhone
    } else {
      Orientation.unlockAllOrientations(); // Allow rotation on iPad and others
    }
  
    // return () => {
    //   Orientation.unlockAllOrientations(); // Clean up on unmount
    // };
  }, []);
  

  useEffect(() => {
    ensureFirebaseInitialized().then(() => {
      console.log('✅ Firebase initialized before any usage');
      requestUserPermission();
      // notificationListener();
      setFirebaseReady(true);
    });
  }, []);

  if (!firebaseReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading Firebase...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppNavigator />
      <Toast />
      <OfflinePopup />
    </GestureHandlerRootView>
    </SafeAreaProvider>
  );
};

export default App;
