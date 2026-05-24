import { NavigatorScreenParams } from "@react-navigation/native";

export type MainTabParamList = {
  Catalog: undefined;
  Rentals: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  Login: {
    redirectToTab?: keyof MainTabParamList;
  } | undefined;
  Register: {
    redirectToTab?: keyof MainTabParamList;
  } | undefined;
  ForgotPassword: {
    redirectToTab?: keyof MainTabParamList;
  } | undefined;
  PersonalData: undefined;
  VerifyCode: {
    mode: "login" | "register" | "reset-password";
    phone: string;
    password: string;
    fullName?: string;
    redirectToTab?: keyof MainTabParamList;
  };
};
