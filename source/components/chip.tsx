import {
  Image,
  ImageRequireSource,
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import React, {
  useContext,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
  ReactNode,
} from 'react';
import COLORS from '../utils/colors';
import {text} from 'stream/consumers';

interface ChipProps {
  text?: string;
  withDot?: boolean;
  dotStyles?: StyleProp<ViewStyle>;
  txtStyles?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  dot?: boolean;
}
const Chip = ({text, dotStyles, txtStyles, containerStyle, dot}: ChipProps) => {

  const getChipStyles = (status: string) => {
    switch (status) {
      case 'New':
        return {
          containerStyle: {backgroundColor: COLORS.Gray3, paddingHorizontal: 15},
          txtStyles: {color: COLORS.Black},
        };
      case 'In Progress':
        return {
          containerStyle: {backgroundColor: COLORS.Golden},
          txtStyles: {color: COLORS.Black},
        };
      case 'Completed':
        return {
          containerStyle: {backgroundColor: COLORS.Green},
          txtStyles: {color: COLORS.Black},
        };
      case 'Canceled':
        return {
          containerStyle: {backgroundColor: COLORS.Red5},
          txtStyles: {color: COLORS.Black4},
        };
      default:
        return {
          containerStyle: {},
          txtStyles: {},
        };
    }
  };
  
  return (
    <View>
      <View style={[styles.container, containerStyle,text && getChipStyles(text).containerStyle]}>
        {dot && <View style={[styles.dot, dotStyles]} />}
        <Text style={[styles.text, txtStyles,text && getChipStyles(text).containerStyle]}>{text}</Text>
      </View>
    </View>
  );
};

export default Chip;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.Pink,
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 5,
    marginHorizontal: 4,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.Red1,
    marginRight: 5,
  },
  text: {
    color: COLORS.Red1,
    fontSize: 12,
    lineHeight: 14,
    fontWeight: '500',
    textAlign: 'center',
    textAlignVertical: 'center'
  },
});
