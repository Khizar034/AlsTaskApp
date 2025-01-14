import {
  NativeStackScreenProps
} from '@react-navigation/native-stack';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import {
  TaskStackParamList
} from '../../navigation/navigationPropTypes';
import { useEffect } from 'react';
import useTaskStore from '../../zustand/stores/tasksStore';

type PrivacyPolicyScreenProps = NativeStackScreenProps<
TaskStackParamList,
  'TasksDetail'
>;

const TasksDetail = ({navigation,route}: PrivacyPolicyScreenProps) => {
  const {isLoading, error, TasksList,} = useTaskStore();

  
  return (
    <View>
      <SafeAreaView />
      
      <TouchableOpacity onPress={()=>{               
        navigation.goBack()
        }}>
      <Text>{route.params.taskId}</Text>

      </TouchableOpacity>
    </View>
  );
};

export default TasksDetail;
