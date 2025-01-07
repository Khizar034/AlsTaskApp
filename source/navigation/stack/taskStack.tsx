import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Tasks from '../../screens/tasks/Tasks';
import TaskDetails from '../../screens/details';
import {TaskStackParamList} from '../navigationPropTypes';

const Stack = createNativeStackNavigator<TaskStackParamList>();

const TasksStack: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Tasks"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Tasks" component={Tasks} />
      <Stack.Screen name="TasksDetail" component={TaskDetails} />
    </Stack.Navigator>
  );
};

export default TasksStack;
