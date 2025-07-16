import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet, TouchableOpacity,useWindowDimensions,NativeSyntheticEvent } from 'react-native';
import Home from '../../screens/home';
import TaskStack from '../stack/taskStack';
import Notifications from '../../screens/notifications';
import Profile from '../../screens/profile';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import { TabParamList } from '../navigationPropTypes';
import { hp, normalize, wp } from '../../utils/responsiveUtils';
import {useTabLoading} from '../../navigation/tabs/TabLoadingContext';
import useTaskStore from '../../zustand/stores/tasksStore';

const Tab = createBottomTabNavigator<TabParamList>();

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

export const tabBarStyle = {
  height: hp('7%'),
  borderTopLeftRadius: 16,
  borderTopRightRadius: 16,
  paddingTop: 3,
};

const getTabIcon = (routeName: keyof TabParamList) => {
  switch (routeName) {
    case 'Home':
      return Images.Home;
    case 'Tasks':
      return Images.Tasks;
    case 'Notifications':
      return Images.Notifications;
    case 'Profile':
      return Images.Profile;
    default:
      return null;
  }
};


const getTabRouteName = (targetKey: string, routes: any[]): string | null => {
  // React Navigation event 'target' is the key of the tab route
  const match = routes.find(r => r.key === targetKey);
  return match?.name ?? null;
};

export default function TabNavigator() {
  const { notifications } = useTaskStore();
  const { loading } = useTabLoading();

  const { width:screenWidth } = useWindowDimensions();
  const navigateToRoute = (navigation: any, routeName: keyof TabParamList) => {
    navigation.navigate(routeName);
  };

  return (
    <Tab.Navigator
    // initialRouteName="Home"
    initialRouteName="Profile"
      screenListeners={({ navigation, route }) => ({
        tabPress: (e: NativeSyntheticEvent<any> & { target?: string }) => {
          const routes = navigation.getState().routes;
          const tabName = getTabRouteName(e.target || '', routes);
          if (tabName && loading[tabName]) {
            e.preventDefault();           
            return;
          }
        }
      })}
      screenOptions={({ route, navigation }) => ({
        headerShown: false,
        tabBarLabel: tabName[route.name as keyof TabParamList] || '',
        tabBarLabelStyle: { fontSize: normalize(8), },
        tabBarHideOnKeyboard: true,
        tabBarStyle,
        tabBarActiveTintColor: COLORS.Red,
        tabBarIcon: ({ focused }) => {
          const iconName = getTabIcon(route.name as keyof TabParamList);
          if (!iconName) return null;

          return (
            <TouchableOpacity
              onPress={() =>
                navigateToRoute(navigation, route.name as keyof TabParamList)
              }>
              <Image
                source={iconName}
                style={[
                  styles.iconStyle,
                  { tintColor: focused ? COLORS.Red : COLORS.Gray },
                ]}
              />
            </TouchableOpacity>
          );
        },
      })}
      
      >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Tasks" component={TaskStack}  />
      <Tab.Screen
        name="Notifications"
        component={Notifications}
        options={
          notifications && notifications?.unreadCount>0
            ? {
              tabBarBadge: notifications?.unreadCount||0,
              tabBarIconStyle: {
                width: notifications?.unreadCount >= 10 ?  screenWidth>600?'24%':  '52%' : '38%',
              },             
              
            }
            : {}
        }
      />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconStyle: {
    height: wp(5.5),
    width: wp(5.5),
    marginRight:wp(1),
    resizeMode: 'contain',
  },
});
