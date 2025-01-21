import {View, Text, SafeAreaView, Button} from 'react-native';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import {
  RootStackParamList,
  TabParamList,
} from '../../navigation/navigationPropTypes';
import DateRangePicker from '../../components/dateRangePicker';
import {  useState} from "react";

type PrivacyPolicyScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'PrivacyPolicy'
>;

const PrivacyPolicy = ({navigation}: PrivacyPolicyScreenProps) => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  const handleApply = (dates: { startDate: string; endDate: string }) => {
      console.log('Selected Dates:', dates);
  };

  return (
      <View>
          <Button title="Show Date Picker" onPress={() => setModalVisible(true)} />
          <DateRangePicker
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                onApply={handleApply}
            />
        </View>
    );
};

export default PrivacyPolicy;
