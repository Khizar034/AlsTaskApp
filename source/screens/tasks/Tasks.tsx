import {View, Text} from 'react-native';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import {
  RootStackParamList,
  TabParamList,
  TaskStackParamList,
} from '../../navigation/navigationPropTypes';

type TasksScreenProps = NativeStackScreenProps<TaskStackParamList, 'Tasks'>;

const Tasks = ({navigation}: TasksScreenProps) => {
  return (
    <View>
      <Text>Tasks</Text>
    </View>
  );
};

export default Tasks;
