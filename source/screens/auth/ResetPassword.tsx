import {
  View,
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import {
  RootStackParamList,
  TabParamList,
} from '../../navigation/navigationPropTypes';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import {useState} from 'react';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import AuthStyles from './authStyles';
import {SimpleAlertMessagePopup} from '../../components/alertPopup';
import {useHeaderHeight} from '@react-navigation/elements';
import useAuthStore from '../../zustand/stores/authStore';
import { hp, normalize, wp } from '../../utils/responsiveUtils';

type ResetPasswordScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ResetPassword'
>;

const ResetPassword = ({navigation}: ResetPasswordScreenProps) => {
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [newpassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorShown, setErrorShown] = useState(false);
  const {resetPassword}=useAuthStore();

  const [popupVisible, setPopupVisible] = useState(false);
  const headerHight = useHeaderHeight();
  const saveNewClickHandler =async () => {        
    // Validation logic
    if (!otp) {      
      Alert.alert('Error', 'Please enter the OTP.')
      return;
    }
    if (isNaN(Number(otp))) {
      // setErrorShown(true);      
      Alert.alert('Error', 'OTP must be a valid number.')
      return;
    }
    if (!password) {
      // setErrorShown(true);      
      Alert.alert('Error', 'Please enter a new password.')
      return;
    }
    if (password.length < 8) {
      // setErrorShown(true);      
      Alert.alert('Error', 'Password must be at least 8 characters long.')
      return;
    }
    if (!newpassword) {
      // setErrorShown(true);      
      Alert.alert('Error', 'Please re-enter the new password.')
      return;
    }
    if (password !== newpassword) {
      // setErrorShown(true);
      Alert.alert('Error', 'Passwords do not match.')
      return
    }
    // If all validations pass, proceed with saving the new password
    let result=await resetPassword(otp,newpassword);
    console.log("result is ",result);
    
    if(result){
      setPopupVisible(true)
    }
    else{
      Alert.alert("LogiTask","Email Not exist in our System");
    }
    // setPopupVisible(true)
    // setErrorShown(false);
  };
  return (
    <View style={AuthStyles.container}>
      <SafeAreaView />
      <StatusBar backgroundColor={COLORS.Gray4} />
      <Image
        source={Images.alSharqiLogo}
        width={wp(62.19)}
        height={hp(13.73)}
        style={{
          alignSelf: 'center',          
          marginVertical: hp(2.29),
        }}
        resizeMode="contain"
      />
      <Text style={AuthStyles.title}>Reset password</Text>
      <Text style={[AuthStyles.subTtile, {marginBottom: errorShown ? hp(3.43) : hp(6.86)}]}>
        Reset your password here
      </Text>
      <KeyboardAvoidingView behavior="position" keyboardVerticalOffset={50}>
        <TextField
          placeholder="Enter OTP sent to your email"
          title="OTP"
          rowContainerStyle={AuthStyles.rowContainerStyle}
        textInputStyle={AuthStyles.textInputStyle}
        mainContainer={AuthStyles.mainContainer}


          value={otp}
          keyboardType='number-pad'
          onChangeText={setOtp}
        />
        <View style={{height: hp(4.58)}} />
        <TextField
          placeholder="Enter your password"
          title="New Password*"
          rowContainerStyle={AuthStyles.rowContainerStyle}
        textInputStyle={AuthStyles.textInputStyle}
        mainContainer={AuthStyles.mainContainer}


          rightIcon={showPassword ?  Images.Eye:Images.EyeSlash}
          rightIconPress={() => setShowPassword(!showPassword)}
          secureTextEntry={showPassword ? false : true}
          value={password}
          onChangeText={setPassword}
        />
        <View style={{height: hp(4.58)}} />
        <TextField
          placeholder="Enter your password"
          title="Re-enter new password*"
          rowContainerStyle={AuthStyles.rowContainerStyle}
        textInputStyle={AuthStyles.textInputStyle}
        mainContainer={AuthStyles.mainContainer}

          rightIcon={showPassword ?  Images.Eye:Images.EyeSlash}
          rightIconPress={() => setShowPassword(!showPassword)}
          secureTextEntry={showPassword ? false : true}
          value={newpassword}
          onChangeText={setNewPassword}
          
        />
      </KeyboardAvoidingView>
      <View style={{height: hp(5.72)}} />
      <Button
        title="Save new password"
        btnStyle={{}}
        onPress={saveNewClickHandler}
        textStyle={AuthStyles.btnTxtStyle}
      />
      <SimpleAlertMessagePopup
        modalVisible={popupVisible}
        handleClose={() => {
          setPopupVisible(false);
        }}
        outlinedRedButton
        btnText="Login account"
        AppModalTitle="Successfully!"
        AppModalDescriptionComponent={() => (
          <View style={{paddingHorizontal: wp(4.98)}}>
            <Text
              style={{color: COLORS.Gray2, fontSize: normalize(14), textAlign: 'center'}}>
              Your password has been successfully reset
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default ResetPassword;
