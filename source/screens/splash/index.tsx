import { View, Text, ImageBackground, StatusBar, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from "../../navigation/navigationPropTypes";
import COLORS from "../../utils/colors";
import Images from "../../assets/images";
import { useEffect } from "react";
import storageService from "../../utils/storageUtils";

type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const Splash = ({ navigation }: SplashScreenProps) => {

    useEffect(() => {
        const timeout = setTimeout(async () => {
           const userToken =await storageService.getItem("userToken")
           if(userToken){
               navigation.replace("Main");
           }
           else{
               navigation.replace("Login");
           }
        }, 2000);
        return () => clearTimeout(timeout);
    }, [navigation]);
    const btnPress = () => {
        navigation.replace("Login")
    }

    return (
        <>
            <StatusBar backgroundColor={COLORS.Red3} />
            <ImageBackground
                style={[AppStyles.container, AppStyles.jCenterACenter]}
                source={Images.Splash}
                resizeMode="cover">
            </ImageBackground>
        </>
    )
}

export default Splash;

const AppStyles = StyleSheet.create({
    container: {
        flex: 1
    },
    jCenterACenter: {
        justifyContent: 'center',
        alignItems: 'center'
    }
})