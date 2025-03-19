import {
  View,
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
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
import {
  LogoutPopup,
  SimpleAlertMessagePopup,
} from '../../components/alertPopup';
import useAuthStore from '../../zustand/stores/authStore';

type ForgotPasswordScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ForgotPassword'
>;

const ForgotPassword = ({navigation}: ForgotPasswordScreenProps) => {
  const [email, setEmail] = useState('');
  const [popupVisible, setPopupVisible] = useState(false);
  const [messagePopupVisible, setMessagePopupVisible] = useState('');
  const {getForgotPassword}=useAuthStore()

  function check_email(val:string){
    if(!val.match(/\S+@\S+\.\S+/)){ // Jaymon's / Squirtle's solution
        // Do something
        return false;
    }
    if( val.indexOf(' ')!=-1 || val.indexOf('..')!=-1){
        // Do something
        return false;
    }
    return true;
}

  const sbmitClickHandler = async() => {
    let isValidEmail=check_email(email)
    if(isValidEmail){
      // api call and on success show the popup
      let result=await getForgotPassword(email);
      if(result){
        setPopupVisible(true)
      }
      else{
        setPopupVisible(true)

        // Alert.alert("LogiTask","Email Not exist in our System");
      }
    }
    // navigation.navigate('ResetPassword', {someThingIfBackLink: ''});
  };
  return (
    <View style={AuthStyles.container}>
      <SafeAreaView />
      <StatusBar backgroundColor={COLORS.Gray4} />
      <Image
        source={Images.alSharqiLogo}
        width={250}
        height={120}
        style={{
          alignSelf: 'center',
          height: 120,
          width: 230,
          marginVertical: 20,
        }}
        resizeMode="contain"
      />
      <Text style={AuthStyles.title}>Forgot password</Text>
      <Text
        style={[
          AuthStyles.subTtile,
          {textAlign: 'center', width: '90%', marginVertical: 5},
        ]}>
        Reset your account password using your registered email or user name
      </Text>
      <View style={{marginTop: 40}}>
        <TextField
          placeholder="Enter your email address here"
          title="Email*"
          rowContainerStyle={AuthStyles.inputStyles}
          value={email}
          onChangeText={setEmail}
        />
      </View>
      <View style={{height: 50}} />

      <Button
        title="Submit"
        disabled={!check_email(email)}
        btnStyle={{}}
        onPress={sbmitClickHandler}
        textStyle={AuthStyles.btnTxtStyle}
      />

      <View style={{flex: 1, justifyContent: 'flex-end'}}>
        <TouchableOpacity
          style={AuthStyles.fpHavePasswordContainer}
          onPress={() => navigation.navigate('Login')}>
          <Text style={AuthStyles.fpHavePassword}>
            Have a password?{' '}
            <Text
              style={[
                AuthStyles.fpHavePassword,
                {color: COLORS.Black, fontWeight: '600',textDecorationLine:'underline'},
              ]}>
              Login
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
      <SimpleAlertMessagePopup
        modalVisible={popupVisible}
        handleClose={() => {
          setMessagePopupVisible('');
          setPopupVisible(false);
        }}
        HandleCustomRout={()=>{
          navigation.navigate('ResetPassword', {someThingIfBackLink: ''})
        }}
        // outlinedRedButton
        AppModalTitle="Thank you!"
        AppModalDescriptionComponent={() => (
          <View style={{paddingHorizontal: 20}}>
            <Text
              style={{color: COLORS.Gray2, fontSize: 14, textAlign: 'center'}}>
              Thanks! We've sent password reset instructions to your email {``}
              <Text style={{fontWeight: 'bold'}}>
                {email}
              </Text>
              {` `}
              Please check your inbox, and if needed, your spam folder
            </Text>
          </View>
        )}
      />

      {/* <LogoutPopup
                             modalVisible={popupVisible}
                             handleLogout={()=>{}}
                             handleClose={() => {
                                 setMessagePopupVisible('');
                                 setPopupVisible(false)
                             }}                            
                             // outlinedRedButton
                             btnText="Logout"
                             AppModalTitle="Logout of John Doe?"
                             
                        /> */}
    </View>
  );
};

export default ForgotPassword;
