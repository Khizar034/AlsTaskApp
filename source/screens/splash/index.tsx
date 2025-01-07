import React, {useEffect} from 'react';
import {View, ImageBackground, StatusBar, StyleSheet} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/navigationPropTypes';
import COLORS from '../../utils/colors';
import Images from '../../assets/images';
import storageService from '../../utils/storageUtils';

type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const Splash: React.FC<SplashScreenProps> = ({navigation}) => {
  useEffect(() => {
    const navigateToScreen = async () => {
      const userToken = await storageService.getItem('userToken');
      if (userToken) {
        navigation.replace('Main');
      } else {
        navigation.replace('Login');
      }
    };
    const timeout = setTimeout(navigateToScreen, 2000);
    return () => clearTimeout(timeout);
  }, [navigation]);

  return (
    <View style={AppStyles.container}>
      <StatusBar backgroundColor={COLORS.Red6} barStyle="light-content" />
      <ImageBackground
        style={AppStyles.jCenterACenter}
        source={Images.Splash}
        resizeMode="cover"
      />
    </View>
  );
};

export default Splash;

const AppStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  jCenterACenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
