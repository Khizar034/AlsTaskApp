import {View, Text, SafeAreaView} from 'react-native';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import {
  RootStackParamList,
  TabParamList,
} from '../../navigation/navigationPropTypes';

type TermsAndConditionScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'TermsAndCondition'
>;

const TermsAndCondition = ({navigation}: TermsAndConditionScreenProps) => {
  return (
    <View>
      <SafeAreaView />
      <Text>TermsAndCondition</Text>
    </View>
  );
};

export default TermsAndCondition;
