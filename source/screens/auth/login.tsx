import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/navigationPropTypes';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import AuthStyles from './authStyles';
import useAuthStore from '../../zustand/stores/authStore';
import Loader from '../../components/loader';

export type LoginScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Login'
>;

const Login: React.FC<LoginScreenProps> = ({navigation}) => {
  const {isLoading, error, LoginUser} = useAuthStore();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorShown, setErrorShown] = useState(false);

  const checkValidity = () => {
    if (!name || !password || password.length<6) {
      // setError('Invalid user name or password')
      return false;
    } else return true;
  };

  const signInClickHandler = async () => {
    if (checkValidity()) {
      const result = await LoginUser(name, password, () => {
        navigation.replace('Main');
      });
    }
  };

  return (
    <View style={AuthStyles.container}>
      <SafeAreaView />
      <StatusBar backgroundColor={COLORS.Gray4} />
      {isLoading && <Loader loading={isLoading} />}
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
      <Text style={AuthStyles.title}>Welcome back!</Text>
      <Text style={[AuthStyles.subTtile, {marginBottom: error ? 30 : 60}]}>
        Sign in to get started
      </Text>
      {error && (
        <Text
          style={[
            AuthStyles.subTtile,
            {color: COLORS.Red, marginBottom: error ? 30 : 0},
          ]}>
          Invalid username or password
        </Text>
      )}
      <TextField
        placeholder="Enter your username"
        title="Username*"
        rowContainerStyle={AuthStyles.inputStyles}
        value={name}
        onChangeText={setName}
      />

      <View style={{height: 40}} />
      <TextField
        placeholder="Enter your password"
        title="Password*"
        rowContainerStyle={AuthStyles.inputStyles}
        rightIcon={showPassword ?  Images.Eye:Images.EyeSlash}
        rightIconPress={() => setShowPassword(!showPassword)}
        secureTextEntry={showPassword ? false : true}
        value={password}
        autoCapitalize='none'
        onChangeText={setPassword}
        onSubmitEditing={signInClickHandler}
      />
      <View style={{alignSelf: 'flex-end', marginTop: 20, marginBottom: 50}}>
        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={AuthStyles.forgotTxt}>Forgot password?</Text>
        </TouchableOpacity>
      </View>

      <Button
        title="Sign in"
        btnStyle={{}}
        onPress={signInClickHandler}
        disabled={!checkValidity()}
        textStyle={AuthStyles.btnTxtStyle}
      />
    </View>
  );
};

export default Login;
