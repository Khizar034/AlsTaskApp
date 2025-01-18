import React from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import AppNavigator from './source/navigation';
import { requestUserPermission,notificationListener} from './source/utils/notificationUtils'

const App: React.FC = () => {
  React.useEffect(() => {
    requestUserPermission();
    notificationListener();
  }, [])
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <AppNavigator />
    </GestureHandlerRootView>
  );
};

export default App;
