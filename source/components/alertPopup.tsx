import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ViewStyle,
  TextStyle,
  StyleProp,
  DimensionValue,
  Image,
  Modal,
} from 'react-native';
import React from 'react';
import Images from '../assets/images';
import COLORS from '../utils/colors';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/navigationPropTypes';
import { hp, normalize, wp } from '../utils/responsiveUtils';

interface SimpleAlertMessagePopupProps {
  modalVisible: boolean;
  handleClose: () => void;
  HandleCustomRout?: () => void;
  AppModalTitle?: string;
  modalStyle?: StyleProp<ViewStyle>;
  AppModalDescription?: string;
  outlinedRedButton?: boolean;
  btnText?: string;
  outlined?: boolean;
  AppModalDescriptionComponent?: React.ComponentType;
}

export const SimpleAlertMessagePopup: React.FC<SimpleAlertMessagePopupProps> = ({
  modalVisible,
  handleClose,
  AppModalTitle,
  modalStyle,
  AppModalDescription,
  outlinedRedButton,
  btnText,
  HandleCustomRout,
  outlined,
  AppModalDescriptionComponent,
}) => {
  const navigation = useNavigation() as NativeStackNavigationProp<RootStackParamList>;
  const getButton = () => {
    if (outlinedRedButton) {
      return (
        <TouchableOpacity style={[styles.btnLogin]} onPress={() => { navigation.popToTop() }}>
          <Text style={[styles.btnClose, { color: COLORS.Red }]}>
            {btnText ?? 'Login account'}
          </Text>
        </TouchableOpacity>
      );
    } else if (outlined) {
      return (
        <TouchableOpacity onPress={handleClose}>
          <Text style={styles.btnClose}> x Close</Text>
        </TouchableOpacity>
      );
    } else {
      return (
        <TouchableOpacity onPress={HandleCustomRout ? HandleCustomRout : handleClose}>
          <Text style={styles.btnClose}> x Close</Text>
        </TouchableOpacity>
      );
    }
  };

  return (
    <Modal visible={modalVisible} transparent={true} animationType="fade">
      <View style={styles.centeredView}>
        <View style={[styles.modalView, modalStyle]}>
          <View style={{ alignItems: 'center', position: 'relative' }}>
            <Image source={Images.Success} style={{ width: wp(12.44), height: hp(5.72) }} resizeMode='contain' />
            <Text
              style={[
                styles.modalTitle,
                { textAlign: 'center', color: COLORS.Black, fontSize: normalize(24) },
              ]}>
              {AppModalTitle}
            </Text>
            <View style={{ height: hp(1.14) }} />
            {AppModalDescriptionComponent ? (
              <AppModalDescriptionComponent />
            ) : (
              <Text
                style={[
                  {
                    width: '85%',
                    textAlign: 'center',
                    color: COLORS.Gray2,
                    fontSize: normalize(14),
                  },
                ]}>
                {AppModalDescription}
              </Text>
            )}
            <View
              style={[
                {
                  marginTop: AppModalDescription ? hp(2.86) : hp(4.0),
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                },
              ]}>
              {getButton()}
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// START TASK
interface StartTaskPopupProps {
  modalVisible: boolean;
  handleClose: () => void;
  AppModalTitle?: string;
  btnText?: string;
}

export const StartTaskPopup: React.FC<LogoutPopupProps> = ({
  modalVisible,
  handleClose,
  AppModalTitle,
  handleLogout,
  btnText,
}) => {
  return (
    <Modal visible={modalVisible} transparent={true} animationType="fade">
      <View style={styles.centeredView}>
        <View style={[styles.modalView,{ padding: wp(1.73),paddingVertical:hp(1.14),}]}>
          <TouchableOpacity style={{ alignItems: 'flex-end',width:'100%',marginBottom:hp(1.14) }} onPress={handleClose}>
            <Image
              source={Images.CrossOutlined}
              style={{ width: wp(7.46), height: wp(7.46) }}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <View style={{ alignItems: 'center', position: 'relative',marginTop:hp(1.14),width:'90%' }}>
            <Text
              style={[
                styles.modalTitle,
                { textAlign: 'center', color: COLORS.Black, fontSize: normalize(16),fontWeight:'400' },
              ]}>
              {AppModalTitle}
            </Text>
          </View>
          {/* Cancel text */}
          <View style={[styles.rowSpaceBetweenCenter,{width:'100%',alignItems:'flex-end'}]}>
            <View style={{ height: hp(2.29) }} />
            <TouchableOpacity
              style={{
                padding: wp(4.98),
              }}
              onPress={handleClose}>
              <Text
                style={[
                  styles.btnClose,
                  { fontSize: normalize(14), color: COLORS.Black, fontWeight: '600' },
                ]}>
                No
              </Text>
            </TouchableOpacity>
            <View style={{ height: hp(2.29) }} />
            <TouchableOpacity
              style={[styles.btnLogout]}
              onPress={handleLogout}>
              <Text
                style={[styles.btnClose, { fontSize: normalize(14), color: COLORS.White }]}>
                YES
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// LOGOUT POPUP
interface LogoutPopupProps {
  modalVisible: boolean;
  handleLogout: () => void;
  handleClose: () => void;
  AppModalTitle?: string;
  btnText?: string;
}

export const LogoutPopup: React.FC<LogoutPopupProps> = ({
  modalVisible,
  handleLogout,
  handleClose,
  AppModalTitle,
  btnText,
}) => {
  return (
    <Modal visible={modalVisible} transparent={true} animationType="fade">
      <View style={[styles.centeredView,{zIndex:1023}]}>
        <View style={[styles.modalView]}>
          <View style={{ alignItems: 'center', position: 'relative' }}>
            <Text
              style={[
                styles.modalTitle,
                { textAlign: 'center', color: COLORS.Black, fontSize: normalize(16) },
              ]}>
              {AppModalTitle}
            </Text>
            <View style={{ height: hp(2.29) }} />
            <TouchableOpacity style={[styles.btnLogout]} onPress={handleLogout}>
              <Text
                style={[styles.btnClose, { fontSize: normalize(14), color: COLORS.White }]}>
                {btnText ?? 'Logout'}
              </Text>
            </TouchableOpacity>
            {/* Cancel text */}
            <View style={{ height: hp(2.29) }} />
            <TouchableOpacity
              style={
                [
                  // styles.btnLogout,
                ]
              }
              onPress={handleClose}>
              <Text
                style={[
                  styles.btnClose,
                  { fontSize: normalize(14), color: COLORS.Gray1, fontWeight: '600' },
                ]}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    width: '80%',
    backgroundColor: COLORS.White,
    borderRadius: wp(4.98),
    padding: wp(4.98),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: wp(1),
    elevation: 5,
  },
  modalTitle: {
    fontSize: normalize(18),
    fontWeight: 'bold',
    color: COLORS.Black,
  },
  btnClose: {
    fontSize: normalize(16),
    color: COLORS.Black,
    fontWeight: 'bold',
  },
  btnLogin: {
    alignSelf: 'center',
    paddingVertical: hp(0.57),
    width: '60%',
    backgroundColor: COLORS.White,
    alignItems: 'center',
    borderRadius: wp(2.49),
    borderWidth: wp(0.25),
    borderColor: COLORS.Red,
  },
  btnLogout: {
    alignSelf: 'center',
    paddingVertical: hp(1.14),
    // width: '50%',
    paddingHorizontal: hp(9.95),
    backgroundColor: COLORS.Red1,
    alignItems: 'center',
    borderRadius: wp(2.49),
  },
  rowSpaceBetweenCenter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop:hp(2.29)
  }})