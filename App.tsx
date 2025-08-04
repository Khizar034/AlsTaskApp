import React, { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './source/navigation';
import Toast from 'react-native-toast-message';
import OfflinePopup from './source/components/offlinePopup';
import { requestUserPermission, notificationListener } from './source/utils/notificationUtils';
import { ensureFirebaseInitialized } from './source/utils/firebaseInit';
import { LogBox, View, Text } from 'react-native';

LogBox.ignoreAllLogs();

const App: React.FC = () => {
  const [firebaseReady, setFirebaseReady] = useState(false);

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
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppNavigator />
      <Toast />
      <OfflinePopup />
    </GestureHandlerRootView>
  );
};

export default App;
