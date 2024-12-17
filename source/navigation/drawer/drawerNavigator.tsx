import {Text} from 'react-native'
import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView,DrawerNavigationProp } from '@react-navigation/drawer';
import { ProfileDrawerParamList } from '../navigationPropTypes';
import Profile from '../../screens/profile';



const CustomDrawerContent=(props:DrawerContentComponentProps)=>{
  return(
<DrawerContentScrollView {...props}>
<Text> abc</Text>
</DrawerContentScrollView>
  )
}

const Drawer = createDrawerNavigator<ProfileDrawerParamList>();
// const Drawer = createDrawerNavigator<ProfileDrawerParamList>();

const DrawerNavigator = () => {
 return (
    <Drawer.Navigator
    drawerContent={(props)=><CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="Profile" component={Profile} />
    </Drawer.Navigator>
  )
}
  
  export default DrawerNavigator;