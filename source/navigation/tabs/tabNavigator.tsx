import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React, { useCallback, useEffect } from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import Home from '../../screens/home';
import Notifications from '../../screens/notifications';
import * as navigationPropTypes from '../navigationPropTypes';
// import Profile from '../../screens/profile';
import Images from '../../assets/images';
// import Tasks from '../../screens/tasks/Tasks';
import COLORS from '../../utils/colors';
import Profile from '../../screens/profile';
import useTaskStore from '../../zustand/stores/tasksStore';
import TaskStack from '../stack/taskStack';

const Tab = createBottomTabNavigator<navigationPropTypes.TabParamList>();

type tabNamesType = {
  Home: string;
  Tasks: string;
  Notifications: string;
  Profile: string;
  [key: string]: string;
};
const tabName: tabNamesType = {
  Home: 'Home',
  Tasks: 'Tasks',
  Notifications: 'Notifications',
  Profile: 'Profile',
};

export const tabBarStyle = {borderTopLeftRadius: 15, borderTopRightRadius: 15,height:55};

export default function TabNavigator() {
  const getTabLabel = (name: string) => tabName[name] || '';
  const {agendaTasks,}=useTaskStore()

  const navigateToRoute = (navigation:any,name: keyof navigationPropTypes.TabParamList) => {
    navigation.navigate(name);
  };
 

  return (
    <Tab.Navigator
      initialRouteName="Home"
      // options={({ route }) => ({
      //   tabBarStyle: { display: route?.name === 'TasksDetail' ? 'none' : 'flex' },
      // })}
      screenOptions={({route, navigation}) => ({
        headerShown: false,
        tabBarLabel: getTabLabel(route.name),        
        tabBarHideOnKeyboard:true,
        tabBarStyle: [
          {            
            alignItems: 'center',
            ...tabBarStyle,
          },
        ],
        
        tabBarActiveTintColor: COLORS.Red,
        tabBarIcon: ({focused}) => {
          let iconName;
          switch (route.name) {
            case 'Home':
              iconName = Images.Home;
              break;
            case 'Tasks':
              iconName = Images.Tasks;
              break;
            case 'Notifications':
              iconName = Images.Notifications;
              break;
            case 'Profile':
              iconName = Images.Profile;
              break;
            default:
              break;
          }
const screenName = route.name as keyof navigationPropTypes.TabParamList;
          return (
            <TouchableOpacity onPress={() => navigateToRoute(navigation,screenName)}>              
              <Image
                source={iconName}
                style={[
                  styles.iconStyle,
                  {tintColor: focused ? COLORS.Red : COLORS.Gray},
                ]}
              />
            </TouchableOpacity>
          );
        },
      })}
      >
      <Tab.Screen name="Home" component={Home}       />
      <Tab.Screen name="Tasks" component={TaskStack} />
      <Tab.Screen name="Notifications" component={Notifications}  
                  options={agendaTasks?.length ? {tabBarBadge:agendaTasks.length}:{}}/>
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    height: '100%',
    width: 60,
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderRadius: 4,
    marginTop: 15,
  },
  iconStyle: {
    height: 21,
    width: 21,
    resizeMode: 'contain',
  },
  labelStyle: {
    fontSize: 10,
  },
});
