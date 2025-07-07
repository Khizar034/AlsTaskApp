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
import { hp, normalize, wp } from '../utils/responsiveUtils';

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
            backgroundColor: COLORS.GrayChipBg,
            paddingHorizontal: wp(3.73),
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
      case 'Cancelled':
        return {
          containerStyle: {backgroundColor: COLORS.RedChipBg},
          dotStyles: {backgroundColor: COLORS.Black4},
          txtStyles: {color: COLORS.Black4},
        };
      case 'Critical':
        return {
          containerStyle: {backgroundColor: COLORS.RedChipLightBg},
          dotStyles: {backgroundColor: COLORS.Red},
          txtStyles: {color: COLORS.Red},
        };
      case 'High':
        return {
          containerStyle: {
            backgroundColor: COLORS.orangeChipBg,
            paddingHorizontal: wp(1.24), 
          },
          dotStyles: {backgroundColor: COLORS.Orange},
          txtStyles: {color: COLORS.Orange},
        };
      case 'Medium':
        return {
          containerStyle: {backgroundColor: COLORS.lightOrangeChipBg},
          dotStyles: {backgroundColor: COLORS.Orange2},
          txtStyles: {color: COLORS.Orange2},
        };
      case 'Low':
        return {
          containerStyle: {
            backgroundColor: COLORS.yellowChipBg,
            paddingHorizontal: wp(1.24),
          },
          dotStyles: {backgroundColor: COLORS.Yellow3},
          txtStyles: {color: COLORS.Yellow3},
        };
      // case 'Low':
      //   return {
      //     containerStyle: {
      //       backgroundColor: COLORS.Yellow,
      //       paddingHorizontal: 10,
      //     },
      //     dotStyles: {backgroundColor: COLORS.Yellow3},
      //     txtStyles: {color: COLORS.Yellow3},
      //   };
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
    marginLeft: wp(1.24),
    paddingHorizontal: wp(1.74),
    paddingVertical: wp(1.0),
    borderRadius: wp(1.24),
  },
  dot: {
    width: wp(1.24),
    height: wp(1.24),
    backgroundColor: COLORS.Red1,
    borderRadius: wp(0.75),
    marginRight: wp(1.24),
  },
  text: {
    color: COLORS.Red1,
    fontSize: normalize(12),
    fontWeight: '500',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});
