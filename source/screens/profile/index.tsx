import {
  NativeStackScreenProps,
  NativeStackNavigationProp,
  
} from '@react-navigation/native-stack';
import {useEffect, useState} from 'react';
import {View} from 'react-native';
import {LogoutPopup} from '../../components/alertPopup';
import Loader from '../../components/loader';
import {ProfilePopup} from '../../components/profile/profileSidePopup';
import {
  RootStackParamList,
  TabParamList,
} from '../../navigation/navigationPropTypes';
import storageService from '../../utils/storageUtils';
import useAuthStore from '../../zustand/stores/authStore';
import { useNavigation,StackActions, CommonActions } from '@react-navigation/native';

type ProfileScreenProps = NativeStackScreenProps<TabParamList, 'Profile'>;

const Profile = () => {
  const navigation=useNavigation()
  const [isModalVisible, setModalVisible] = useState(true);
  const [isConfirm, setIsConfirm] = useState(false);
  const {isLoading, user, LogoutUser} = useAuthStore();

  useEffect(() => {
    setModalVisible(true);
    const unsubscribe = navigation.addListener('focus', () => {
      setModalVisible(true);
    });
    return unsubscribe;
  }, [navigation]);

  const confirmationHandler = () => setIsConfirm(!isConfirm);
  const hideMainModal = () => setModalVisible(false);
  const resetStack = () => {
    navigation.dispatch(
      StackActions.replace('Splash',)
  )      
  }
  const logout = async () => {
    setIsConfirm(false);
    await LogoutUser({}, () => {
      console.log("here it is");
      
      const mainNavigator =
        navigation.getParent() as NativeStackNavigationProp<RootStackParamList>;
        // const grandParent=navigation.getParent() 

        try {
          console.log("here above reset");
          // resetStack()
          navigation.dispatch(
            CommonActions.reset({
              routes: [
                {
                  name: 'Main',                  
                },
                { name: 'Splash' },
              ]
            })                          
          );
          console.log("here  reset");
          
          // mainNavigator.reset({ index: 0,routes: [{ name: 'Splash' }]});
          // grandParent?.replace('Splash');
          storageService?.clearAll();          
        } catch (error) {
          console.log("error in profile for moving to splash screen.");
          
        }
      console.log("here it is after clearing everything..");
    });
  };
  return (
    <View style={{flex: 1}}>
      {isLoading && <Loader loading={isLoading} />}
      <ProfilePopup
        backPress={() => {
          hideMainModal();
          navigation.goBack();
        }}
        confirmationHandler={confirmationHandler}
        modalVisible={isModalVisible}
        navigationHandler={hideMainModal}
      />
      <LogoutPopup
        modalVisible={isConfirm}
        handleClose={() => {
          setIsConfirm(false);
        }}
        handleLogout={logout}
        AppModalTitle={`Logout of ${user?.name}`}
      />
    </View>
  );
};

export default Profile;
