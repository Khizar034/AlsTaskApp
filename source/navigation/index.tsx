import {NavigationContainer, NavigatorScreenParams } from '@react-navigation/native';
import { createNativeStackNavigator, } from '@react-navigation/native-stack';
import * as navigationPropTypes from './navigationPropTypes';
import Splash from '../screens/splash';
import TabNavigator from './tabs/tabNavigator';
import ForgotPassword from '../screens/auth/forgotPassword';
import ResetPassword from '../screens/auth/ResetPassword';
import Login from '../screens/auth/login';

const Stack = createNativeStackNavigator<navigationPropTypes.RootStackParamList>();

const AppNavigator=()=>{
    return(
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown:false}}>
                <Stack.Screen name='Splash' component={Splash} />                
                <Stack.Screen name='Login' component={Login} />                
                <Stack.Screen name='Main' component={TabNavigator} />
                <Stack.Screen name='ForgotPassword' component={ForgotPassword} />                
                <Stack.Screen name='ResetPassword' component={ResetPassword} /> 
            </Stack.Navigator>
        </NavigationContainer>
    )
}
export default AppNavigator;