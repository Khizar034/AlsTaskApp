import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Image,
} from 'react-native';
import React from 'react';
import COLORS from '../utils/colors';
import Images from '../assets/images';
import { wp,normalize, hp } from '../utils/responsiveUtils';

interface OutLinedButtonProps {
  style?: ViewStyle;
  label: string;
  onPress: () => void;
  labelStyle?: TextStyle;
  disabled?: boolean;
}

export const OutLinedButton: React.FC<OutLinedButtonProps> = ({
  style,
  label,
  onPress,
  labelStyle,
  disabled,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[styles.outlinedBtnContainer, {...style}]}>
      <Text style={[styles.outLinedBtnlabelStyle, {...labelStyle}]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

interface ButtonProps {
  onPress: () => void;
  title?: string;
  btnStyle?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  onPress,
  title,
  btnStyle,
  textStyle,
  disabled,
}) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[styles.container, btnStyle, {opacity: disabled ? 0.5 : 1}]}
      onPress={onPress}>
      <Text style={[{color: COLORS.White, fontSize: normalize(12)}, textStyle]}>
        {title || 'Button'}
      </Text>
    </TouchableOpacity>
  );
};

interface BackButtonProps {
  onPress: () => void;
}

export const BackButton: React.FC<BackButtonProps> = ({onPress}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.backBtnContainer}>
      <Image
        source={Images.BackButton}
        style={{width: wp(5.47), height: wp(5.47)}}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  outlinedBtnContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(4.98),
    paddingVertical: hp(0.69),
    borderColor: COLORS.Red,
    borderWidth: wp(0.37),
    borderRadius: wp(2.99),
  },
  outLinedBtnlabelStyle: {
    color: COLORS.Red,
    fontSize: normalize(16),
  },

  container: {
    backgroundColor: COLORS.Red1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(7.46),
    paddingVertical: hp(1.37),
    borderRadius: wp(1.24),
  },
  backBtnContainer: {
    height: wp(4.98),
    width: wp(4.98),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
