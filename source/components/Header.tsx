import React, {StyleHTMLAttributes} from 'react';
import {
  Platform,
  Text,
  View,
  ViewStyle,
  TextStyle,
  StyleSheet,
  StyleProp,
} from 'react-native';
import COLORS from '../utils/colors';
import {BackButton} from './Button';

interface HeaderProps {
  backButton?: boolean;
  backPress?: () => void;
  title: string;
  RightComponent?: React.FC | null;
  headerStyle?: StyleProp<ViewStyle>;
}

const Header: React.FC<HeaderProps> = ({
  backButton,
  backPress,
  title,
  RightComponent,
  headerStyle,
}) => {
  return (
    <View
      style={[
        styles.rowSpaceBetweenCenter,
        {
          paddingVertical: 13,
          paddingHorizontal: 18,
          borderBottomColor: COLORS.Gray3,
          borderBottomWidth: 1,
        },
        headerStyle,
      ]}>
      {/* Left Section */}
      <View style={styles.rowStartCenter}>
        {backButton && <BackButton onPress={backPress || (() => {})} />}
        <Text
          style={{
            fontSize: 22,
            fontWeight: '500',
            marginHorizontal: 18,
          }}>
          {title}
        </Text>
      </View>

      {/* Right Section */}
      <View>{RightComponent ? <RightComponent /> : null}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  rowSpaceBetweenCenter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowStartCenter: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
});

export default Header;
