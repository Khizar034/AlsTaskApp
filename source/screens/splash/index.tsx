import React, {useEffect} from 'react';
import {StatusBar, ImageBackground, StyleSheet} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/navigationPropTypes';
import COLORS from '../../utils/colors';
import Images from '../../assets/images';
import storageService from '../../utils/storageUtils';
import useAuthStore from '../../zustand/stores/authStore';

type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const Splash: React.FC<SplashScreenProps> = ({navigation}) => {
  const {user} = useAuthStore();
  const {isLoading, error, LoginUser} = useAuthStore();


  useEffect(() => {    

    if(navigation.canGoBack()){
      navigation.reset({
       routes: [      
        {name:'Splash'}    
       ]
      })
    }
    const timeout = setTimeout(async () => {
      try {
        const userToken = await storageService.getItem('userToken');
        if (userToken && user) {
          await LoginUser("", "", () => { 
            console.log("success callback");
                                   
            navigation.replace('Main');
          // navigation.replace('Login');

          }, userToken);
          // navigation.replace('Main');
        } else {
          navigation.replace('Login');
        }
      } catch (error) { 
        console.log("Error Getting User...lOGIN AGAIN",error);        
        navigation.replace('Login'); 
      }
    }, 2000);
    return () => clearTimeout(timeout);
  }, [ user]);

  return (
    <>
      <StatusBar backgroundColor={COLORS.Red6} />
      <ImageBackground
        style={[AppStyles.container, AppStyles.jCenterACenter]}
        source={Images.Splash}
        resizeMode="cover"
      />
    </>
  );
};

export default Splash;

const AppStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  jCenterACenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});