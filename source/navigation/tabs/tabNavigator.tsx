import {StyleSheet, Text, View, Image, ImageSourcePropType} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import * as navigationPropTypes from '../navigationPropTypes';
import Home from '../../screens/home';
import Notifications from '../../screens/notifications';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import ProfileStack from '../stack/profileStack';
import TasksStack from '../stack/taskStack';

const Tab = createBottomTabNavigator<navigationPropTypes.TabParamList>();

const CustomTabNavigator: React.FC<{
  icon: ImageSourcePropType | undefined;
  label: string;
  focused: boolean;
}> = ({icon, label, focused}) => {
  return (
    <View style={[styles.mainContainer]}>
      <Image
        source={icon}
        style={[
          styles.iconStyle,
          {tintColor: focused ? COLORS.Red : COLORS.Gray},
        ]}
      />
      <Text
        style={[
          styles.labelStyle,
          {color: focused ? COLORS.Red : COLORS.Gray},
        ]}>
        {label}
      </Text>
    </View>
  );
};

const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({focused}) => (
            <CustomTabNavigator
              focused={focused}
              icon={Images.Home}
              label={'Home'}
            />
          ),
          tabBarShowLabel: false,
        }}
      />
      <Tab.Screen
        name="TasksStack"
        component={TasksStack}
        options={{
          tabBarIcon: ({focused}) => (
            <CustomTabNavigator
              focused={focused}
              icon={Images.Tasks}
              label={'Tasks'}
            />
          ),
          tabBarShowLabel: false,
        }}
      />
      <Tab.Screen
        name="Notifications"
        component={Notifications}
        options={{
          tabBarIcon: ({focused}) => (
            <CustomTabNavigator
              focused={focused}
              icon={Images.Notifications}
              label={'Notifications'}
            />
          ),
          tabBarShowLabel: false,
          tabBarBadge: '4',
          tabBarBadgeStyle: {
            color: COLORS.White,
            backgroundColor: COLORS.Red3,
          },
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{
          tabBarIcon: ({focused}) => (
            <CustomTabNavigator
              focused={focused}
              icon={Images.Profile}
              label={'Profile'}
            />
          ),
          tabBarShowLabel: false,
        }}
      />
    </Tab.Navigator>
  );
};
export default TabNavigator;

const styles = StyleSheet.create({
  mainContainer: {
    height: '100%',
    width: 60,
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderRadius: 4,
    marginTop: 10,
  },
  iconStyle: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
  },
  labelStyle: {
    fontSize: 10,
    // fontFamily: fonts.PSBo,
    // marginTop: 5,
  },
});
