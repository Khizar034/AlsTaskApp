import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TasksDetail from '../../screens/tasks/TaskDetail';
import Tasks from '../../screens/tasks/Tasks';
import * as navigationPropTypes from '../navigationPropTypes';
import SearchTask from '../../screens/tasks/SearchTask';

const Stack =
  createNativeStackNavigator<navigationPropTypes.TaskStackParamList>();

const TaskStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName="Task">
      <Stack.Screen name="Task" component={Tasks} />
      <Stack.Screen name="SearchTask" component={SearchTask} />
      <Stack.Screen name="TasksDetail" component={TasksDetail} />
    </Stack.Navigator>
  );
};
export default TaskStack;
