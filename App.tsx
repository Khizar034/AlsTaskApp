import React from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {  View,Text} from "react-native";
import AppNavigator from './source/navigation';
import Toast from 'react-native-toast-message';
import { requestUserPermission,notificationListener} from './source/utils/notificationUtils'
import OfflinePopup from './source/components/offlinePopup';
import { LogBox } from 'react-native';
import { TabLoadingProvider } from './source/navigation/tabs/TabLoadingContext';
LogBox.ignoreAllLogs()
const App: React.FC = () => {
  React.useEffect(() => {
    requestUserPermission();
    notificationListener();
  }, [])
  // return(
  //   <View>
  //     <Text>New App</Text>
  //   </View>
  // )
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <TabLoadingProvider>
      <AppNavigator />
      {/* <Text>SBC</Text> */}
      <Toast />
      <OfflinePopup />
      </TabLoadingProvider>
    </GestureHandlerRootView>
  );
};

export default App;