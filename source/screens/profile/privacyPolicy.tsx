import {View, Text, SafeAreaView} from 'react-native';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import {
  RootStackParamList,
  TabParamList,
} from '../../navigation/navigationPropTypes';

type PrivacyPolicyScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'PrivacyPolicy'
>;

const PrivacyPolicy = ({navigation}: PrivacyPolicyScreenProps) => {
  return (
    <View>
      <SafeAreaView />
      <Text>PrivacyPolicy</Text>
    </View>
  );
};

export default PrivacyPolicy;
