import {NavigatorScreenParams} from '@react-navigation/native';

// Define the types for the Auth stack
// export type AuthkStackParamList = {
//   Login: undefined;
//   ForgotPassword: undefined,
//   ResetPassword: { someThingIfBackLink: string }
//   // ResetPassword: undefined
// };

// Define the types for the Task stack
export type TaskStackParamList = {
  Tasks: undefined;
  TasksDetail: {Signature?: string; Remarks?: string}; // Example parameter for TaskDetail screen
};

// Define the types for the Drawer navigation
export type ProfileDrawerParamList = {
  Profile: undefined;
};

// Define the types for the Tab navigation
export type TabParamList = {
  Home: undefined;
  TasksStack: NavigatorScreenParams<TaskStackParamList>;
  Notifications: undefined;
  Profile: NavigatorScreenParams<ProfileDrawerParamList>;
};

// Define the types for the main stack navigation
export type RootStackParamList = {
  Splash: undefined;
  // Auth: undefined;
  Login: undefined;
  Main: undefined;
  ForgotPassword: undefined;
  ResetPassword: {someThingIfBackLink: string};
  // Main: NavigatorScreenParams<TabParamList>
};
