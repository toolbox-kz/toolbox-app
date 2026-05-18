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
  VerifyCode: {
    phone: string;
    password: string;
    redirectToTab?: keyof MainTabParamList;
  };
};
