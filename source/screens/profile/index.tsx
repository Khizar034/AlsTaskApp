import {
    NativeStackScreenProps,
    NativeStackNavigationProp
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

type ProfileScreenProps = NativeStackScreenProps<TabParamList, 'Profile'>;

const Profile = ({navigation}: ProfileScreenProps) => {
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
  const logout = async () => {
    setIsConfirm(false);
    await LogoutUser({}, () => {
      const mainNavigator =
        navigation.getParent() as NativeStackNavigationProp<RootStackParamList>;
      mainNavigator?.replace('Splash');
      storageService.clearAll();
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
