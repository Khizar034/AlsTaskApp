import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import Home from '../../screens/home';
import TaskStack from '../stack/taskStack';
import Notifications from '../../screens/notifications';
import Profile from '../../screens/profile';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import useTaskStore from '../../zustand/stores/tasksStore';
import { TabParamList } from '../navigationPropTypes';
import { hp } from '../../utils/responsiveUtils';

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

export default function TabNavigator() {
  const { agendaTasks } = useTaskStore();

  const navigateToRoute = (navigation: any, routeName: keyof TabParamList) => {
    navigation.navigate(routeName);
  };

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route, navigation }) => ({
        headerShown: false,
        tabBarLabel: tabName[route.name as keyof TabParamList] || '',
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
      })}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Tasks" component={TaskStack} />
      <Tab.Screen
        name="Notifications"
        component={Notifications}
        options={
          agendaTasks?.length
            ? {
              tabBarBadge: agendaTasks?.length,
              tabBarIconStyle: {
                width: agendaTasks?.length >= 10 ? '52%' : '38%',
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
    height: 22,
    width: 22,
    resizeMode: 'contain',
  },
});
