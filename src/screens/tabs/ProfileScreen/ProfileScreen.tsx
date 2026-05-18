import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { CompositeScreenProps, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Text, View } from "react-native";

import { AppButton } from "../../../components/AppButton";
import { useAuth } from "../../../context/AuthContext";
import { MainTabParamList, RootStackParamList } from "../../../navigation/types";
import { ScreenContainer } from "../../shared/ScreenContainer/ScreenContainer";
import { styles } from "./styles";

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, "Profile">,
  {
    navigation: NativeStackNavigationProp<RootStackParamList>;
    route: never;
  }
>;

export function ProfileScreen(_: Props) {
  const rootNavigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { isAuthenticated, signOut, user } = useAuth();

  if (!isAuthenticated) {
    return (
      <ScreenContainer contentStyle={styles.centered}>
        <View style={styles.guestCard}>
          <Text style={styles.guestTitle}>Необходимо войти</Text>
          <AppButton
            title="Войти"
            onPress={() =>
              rootNavigation.navigate("Login", {
                redirectToTab: "Profile",
              })
            }
          />
          <AppButton
            title="Регистрация"
            variant="ghost"
            onPress={() =>
              rootNavigation.navigate("Register", {
                redirectToTab: "Profile",
              })
            }
          />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer contentStyle={styles.content}>
      <View style={styles.profileCard}>
        <Text style={styles.profileName}>{user?.phone}</Text>
      </View>

      <View style={styles.actions}>
        <AppButton title="Выйти" variant="secondary" onPress={() => void signOut()} />
      </View>
    </ScreenContainer>
  );
}
