import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';
import COLORS from '../utils/colors';

interface ChipProps {
  text?: string;
  withDot?: boolean;
  dotStyles?: StyleProp<ViewStyle>;
  txtStyles?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  dot?: boolean;
}

const Chip: React.FC<ChipProps> = ({
  text,
  dotStyles,
  txtStyles,
  containerStyle,
  dot = false,
}) => {
  const getChipStyles = (status: string) => {
    switch (status) {
      case 'New':
        return {
          containerStyle: {
            backgroundColor: COLORS.Gray3,
            paddingHorizontal: 15,
          },
          dotStyles: {backgroundColor: COLORS.Black},
          txtStyles: {color: COLORS.Black},
        };
      case 'In Progress':
        return {
          containerStyle: {backgroundColor: COLORS.Golden},
          dotStyles: {backgroundColor: COLORS.Black},
          txtStyles: {color: COLORS.Black},
        };
      case 'Completed':
        return {
          containerStyle: {backgroundColor: COLORS.Green},
          dotStyles: {backgroundColor: COLORS.Black},
          txtStyles: {color: COLORS.Black},
        };
      case 'Canceled':
        return {
          containerStyle: {backgroundColor: COLORS.Red5},
          dotStyles: {backgroundColor: COLORS.Black4},
          txtStyles: {color: COLORS.Black4},
        };
      case 'Critical':
        return {
          containerStyle: {backgroundColor: COLORS.Red7},
          dotStyles: {backgroundColor: COLORS.Red},
          txtStyles: {color: COLORS.Red},
        };
      case 'High':
        return {
          containerStyle: {
            backgroundColor: COLORS.Yellow2,
            paddingHorizontal: 10,
          },
          dotStyles: {backgroundColor: COLORS.Orange4},
          txtStyles: {color: COLORS.Orange4},
        };
      case 'Medium':
        return {
          containerStyle: {backgroundColor: COLORS.Yellow2},
          dotStyles: {backgroundColor: COLORS.Orange},
          txtStyles: {color: COLORS.Orange},
        };
      case 'Low':
        return {
          containerStyle: {
            backgroundColor: COLORS.Yellow,
            paddingHorizontal: 10,
          },
          dotStyles: {backgroundColor: COLORS.Yellow3},
          txtStyles: {color: COLORS.Yellow3},
        };
      default:
        return {
          containerStyle: {},
          txtStyles: {},
          dotStyles: {},
        };
    }
  };

  return (
    <View
      style={[
        styles.container,
        containerStyle,
        text && getChipStyles(text).containerStyle,
      ]}>
      {dot && (
        <View
          style={[styles.dot, dotStyles, text && getChipStyles(text).dotStyles]}
        />
      )}
      <Text
        style={[styles.text, txtStyles, text && getChipStyles(text).txtStyles]}>
        {text}
      </Text>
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
    marginLeft: 5,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 5,
  },
  dot: {
    width: 5,
    height: 5,
    backgroundColor: COLORS.Red1,
    borderRadius: 3,
    marginRight: 5,
  },
  text: {
    color: COLORS.Red1,
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});
