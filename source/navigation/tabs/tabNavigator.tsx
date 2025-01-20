import React, {useCallback} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Image, StyleSheet, TouchableOpacity} from 'react-native';
import Home from '../../screens/home';
import TaskStack from '../stack/taskStack';
import Notifications from '../../screens/notifications';
import Profile from '../../screens/profile';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import useTaskStore from '../../zustand/stores/tasksStore';
import {TabParamList} from '../navigationPropTypes';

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
  borderTopLeftRadius: 15,
  borderTopRightRadius: 15,
  height: 55,
};

export default function TabNavigator() {
  const getTabLabel = (name: string) => tabName[name] || '';
  const {agendaTasks} = useTaskStore();

  const navigateToRoute = (navigation: any, name: keyof TabParamList) => {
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
        tabBarHideOnKeyboard: true,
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
          const screenName = route.name as keyof TabParamList;
          return (
            <TouchableOpacity
              onPress={() => navigateToRoute(navigation, screenName)}>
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
