import {NavigatorScreenParams} from '@react-navigation/native';

// Define the types for the Task stack
export type TaskStackParamList = {
  // Task: undefined;
  TaskList: undefined;
  SearchTask: {quickFilter?: string; selectedTab: string};
  TasksDetail: {taskId: string; cameFrom?: string}; // Example parameter for TaskDetail screen
};

// Define the types for the Tab navigation
export type TabParamList = {
  Home: undefined;
  Tasks: NavigatorScreenParams<TaskStackParamList>;
  Notifications: undefined;
  Profile: undefined;
};

// Define the types for the main stack navigation
export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Main: undefined;
  ForgotPassword: undefined;
  ResetPassword: {someThingIfBackLink: string};
  PrivacyPolicy: undefined;
  TermsAndCondition: undefined;
  // here my privacy policy etc file will take place
};
