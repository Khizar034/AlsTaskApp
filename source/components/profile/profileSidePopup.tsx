import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Modal,
  Platform,
} from 'react-native';
import React, { useEffect } from 'react';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import Divider from '../divider';
import useAuthStore from '../../zustand/stores/authStore';
import { useNavigation } from '@react-navigation/native';
import { hp, normalize, wp } from '../../utils/responsiveUtils';
import { getInitials } from '../../utils/stringUtils';

interface ProfilePopupProps {
  modalVisible: boolean;
  backPress: () => void;
  confirmationHandler: () => void;
}

enum NavigationOption {
  PrivacyPolicy = 'PrivacyPolicy',
  TermsAndCondition = 'TermsAndCondition',
}

export const ProfilePopup: React.FC<ProfilePopupProps> = ({
  modalVisible,
  backPress,
  confirmationHandler,
}) => {
  const { error, user, LogoutUser } = useAuthStore();
  const navigation = useNavigation();

  const handleNavigatorMove = (screenName: NavigationOption) => {
    backPress();
    const mainNavigator = navigation.getParent();
    mainNavigator?.navigate(screenName);
  };

  useEffect(() => {
    console.log("user ",user);
    
      
  }, [user]);
  return (
    <Modal
      visible={modalVisible}
      transparent={true}
      statusBarTranslucent={false}
      animationType="fade">
      <View style={[styles.centeredView, {zIndex:-238}]}>
        <View style={[styles.modalView]}>
          <TouchableOpacity
            style={styles.rowStartCenter}
            onPress={() => {
              backPress();
              setTimeout(() => {
                navigation.goBack();
              }, 300);
            }}>
            <Image source={Images.BackButton} style={styles.backImg} />
            <Text style={styles.title}>Profile</Text>
          </TouchableOpacity>
          <View style={styles.contentContainer}>
            {/* profile photo */}
            {user?.profileImageUrl ? (
              <Image
                source={{ uri: user?.profileImageUrl }}
                style={styles.circle}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.circle}>
                <Text style={styles.initials}>{getInitials(user?.name || 'AB')}</Text>
              </View>
            )}
            {/* USER NAME */}
            <Text style={styles.title}>{user?.name}</Text>
            <Text style={styles.userRole}>{user?.type}</Text>
            <Text style={[styles.userRole, { color: COLORS.Gray2 }]}>
              {user?.email}
            </Text>
            <Text style={[styles.userRole, { color: COLORS.Gray2 }]}>
              {user?.contact}
            </Text>
            <View style={styles.sapce} />
            <Divider color={COLORS.Gray3} />
            <View style={styles.sapce} />
            <TouchableOpacity
              style={styles.rowStartCenter}
              onPress={() =>
                handleNavigatorMove(NavigationOption.TermsAndCondition)
              }>
              <View style={styles.optionContainer}>
                <Image
                  source={Images.TermsAndCondition}
                  style={styles.optionImg}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.optionTxt}>Terms & Conditions</Text>
            </TouchableOpacity>
            <View style={styles.sapce} />
            {/* privacy policy */}
            <TouchableOpacity
              style={styles.rowStartCenter}
              onPress={() =>
                handleNavigatorMove(NavigationOption.PrivacyPolicy)
              }>
              <View style={styles.optionContainer}>
                <Image
                  source={Images.PrivacyPolicy}
                  style={styles.optionImg}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.optionTxt}>Privacy Policy</Text>
            </TouchableOpacity>
            <View style={styles.sapce} />
            {/* Logout */}
            <TouchableOpacity
              style={styles.rowStartCenter}
              onPress={confirmationHandler}>
              <View style={styles.optionContainer}>
                <Image
                  source={Images.Logout}
                  style={styles.optionImg}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.optionTxt}>Logout</Text>
            </TouchableOpacity>
            {/* alsharqi logo */}
            <View style={[styles.rowSpaceBetweenCenter, styles.logoContainer]}>
              <Image
                source={Images.alSharqiLogo}
                style={styles.logo}
                resizeMode="contain"
              />
              <Text style={styles.appVersion}>
                App Version:1.0.0 (2023-05-16)
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    flex: 1,
    width: wp('69%'),
    height: hp('100%'),
    backgroundColor: COLORS.White,
    borderTopRightRadius: wp(4.98),
    borderBottomRightRadius: wp(4.98),
    padding: wp(1.24),
    paddingTop: wp(13.68),
  },
  backImg: { width: wp(5.22), height: hp(2.29), marginHorizontal: wp(3.48) },
  userRole: { fontSize: normalize(14), color: COLORS.Gray0 },
  title: { fontSize: normalize(21), color: COLORS.Black },
  circle: {
    marginLeft: wp(-1.0),
    marginVertical: hp(0.92),
    marginTop: hp(2.86),
    width: wp(14.93),
    height: wp(14.93),
    borderRadius: wp(14.93),
    backgroundColor: COLORS.Red4,
    justifyContent: 'center',
    alignItems: 'center', 
  },
  initials:{
fontSize:normalize(26),
color:'#ff0000',
fontWeight:'700'
  },
  rowSpaceBetweenCenter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowStartCenter: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  rowStart: { flexDirection: 'row', justifyContent: 'flex-start' },
  contentContainer: {
    alignItems: 'flex-start',
    position: 'relative',
    paddingHorizontal: wp(4.48),
    flex: 1,
  },
  sapce: { height: hp(2.29) },
  optionContainer: {
    height: wp(8.71),
    width: wp(8.71),
    padding: wp(1.24),
    borderRadius: wp(1.74),
    backgroundColor: COLORS.Red4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3.73),
  },
  optionImg: { width: wp(5.97), height: wp(5.97) },
  optionTxt: { fontSize: normalize(16), color: COLORS.Black, fontWeight: '500' },
  logoContainer: { position: 'absolute', bottom: hp(-1.5), left: wp(0.9) },
  logo: { width: wp(22.39), height: wp(22.39), marginHorizontal: wp(1.99) },
  appVersion: { fontSize: normalize(10), color: COLORS.Gray2 },
});