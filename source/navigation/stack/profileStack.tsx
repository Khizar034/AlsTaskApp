import {NavigationContainer, NavigatorScreenParams } from '@react-navigation/native';
import { createNativeStackNavigator, } from '@react-navigation/native-stack';
import * as navigationPropTypes from '../navigationPropTypes';
import DrawerNavigator from '../drawer/drawerNavigator';
import Profile from '../../screens/profile';
import PrivacyPolicy from '../../screens/profile/privacyPolicy';
import TermsAndCondition from '../../screens/profile/termsAndCondition';


// const Stack = createNativeStackNavigator<navigationPropTypes.ProfileDrawerParamList>();
const Stack = createNativeStackNavigator();

const ProfileStack=()=>{
    return(        
            <Stack.Navigator screenOptions={{headerShown:false}}>
                <Stack.Screen name='Profile' component={Profile} />                              
                {/* <Stack.Screen name='DrawerNavigator' component={DrawerNavigator} />                 */}
            </Stack.Navigator>        
    )
}
export default ProfileStack;