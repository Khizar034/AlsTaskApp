import {
  NativeStackScreenProps,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';
import { LogoutPopup } from '../../components/alertPopup';
import Loader from '../../components/loader';
import { ProfilePopup } from '../../components/profile/profileSidePopup';
import {
  RootStackParamList,
  TabParamList,
} from '../../navigation/navigationPropTypes';
import storageService from '../../utils/storageUtils';
import useAuthStore from '../../zustand/stores/authStore';
import { useNavigation, StackActions, CommonActions, useIsFocused } from '@react-navigation/native';
import {useTabLoading } from '../../navigation/tabs/TabLoadingContext';


type ProfileScreenProps = NativeStackScreenProps<TabParamList, 'Profile'>;

const Profile = () => {
  const { setTabLoading } = useTabLoading();
  const [loading, setLoading] = useState(true);

  const navigation = useNavigation();
  const [isModalVisible, setModalVisible] = useState(true);
  const [isConfirm, setIsConfirm] = useState(false);
  const { isLoading, user, LogoutUser,getUserDetail } = useAuthStore();
  const isFocused=useIsFocused();


  useEffect(() => {
    setTabLoading('Profile', true);
    // Simulate async fetch
    setTimeout(() => {
      setTabLoading('Profile', false);
      setLoading(false);
    }, 2000);
    // Optionally clean up
    return () => setTabLoading('Profile', false);
  }, []);

  // useEffect(() => {
  //   setModalVisible(true);
  //   const unsubscribe = navigation.addListener('focus', () => {
  //     setModalVisible(true);
  //   });
  //   return unsubscribe;
  // }, [navigation]);
  useEffect(() => {
    if(isFocused){
      getUserDetail();
    }
  },[isFocused]);

  const confirmationHandler = () => {
    if(Platform.OS=="android"){
      setIsConfirm(!isConfirm);
    }
    else{
      logout()
    }
  }
  const hideMainModal = () => setModalVisible(false);
  const resetStack = () => {
    navigation.dispatch(
      StackActions.replace('Splash')
    );
  };
  const logout = async () => {
    setIsConfirm(false);
    await LogoutUser({}, () => {  
      storageService?.clearAll();    
      const mainNavigator =
        navigation.getParent() as NativeStackNavigationProp<RootStackParamList>;
mainNavigator.push("Splash")
           
    });
  };

  return (
    <View style={{ flex: 1, }}>
      {isLoading ||loading && <Loader loading={isLoading||loading} />}
      <ProfilePopup
        backPress={() => {
          hideMainModal();
        }}
        confirmationHandler={confirmationHandler}
        modalVisible={isModalVisible}
      />
      {isConfirm && (
        <LogoutPopup
          modalVisible={isConfirm}
          handleClose={() => {
            setIsConfirm(false);
          }}
          handleLogout={logout}
          AppModalTitle={`Logout of ${user?.name}?`}
        />
      )}
    </View>
  );
};

export default Profile;