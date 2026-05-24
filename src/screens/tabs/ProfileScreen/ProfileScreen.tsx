import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { CompositeScreenProps, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Alert, Text, View } from "react-native";

import { useAuth } from "../../../context/AuthContext";
import { MainTabParamList, RootStackParamList } from "../../../navigation/types";
import { ScreenContainer } from "../../shared/ScreenContainer/ScreenContainer";
import {
  ActiveRentalCard,
  GuestProfile,
  HistoryCard,
  ProfileHeader,
  SectionHeader,
  SettingsList,
  SupportCard,
} from "./components";
import { activeRentals, profileMenuItems, rentalHistory, type ActiveRental, type ProfileMenuItem } from "./data";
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

  const showStub = (title: string) => {
    Alert.alert(title, "Это демонстрационная заглушка. Функция будет подключена к backend позже.");
  };

  const handleOpenBox = (rental: ActiveRental) => {
    Alert.alert("Открытие бокса", `Команда для ${rental.location} отправлена. Код: ${rental.accessCode}`);
  };

  const handleMenuPress = (item: ProfileMenuItem) => {
    if (item.id === "logout") {
      void signOut();
      return;
    }

    if (item.id === "personal") {
      rootNavigation.navigate("PersonalData");
      return;
    }

    showStub(item.title);
  };

  if (!isAuthenticated || !user) {
    return (
      <ScreenContainer contentStyle={styles.centered}>
        <GuestProfile
          onLogin={() =>
            rootNavigation.navigate("Login", {
              redirectToTab: "Profile",
            })
          }
          onRegister={() =>
            rootNavigation.navigate("Register", {
              redirectToTab: "Profile",
            })
          }
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable contentStyle={styles.content}>
      <ProfileHeader user={user} onTopUp={() => showStub("Пополнение баланса")} />

      <View style={styles.section}>
        <SectionHeader title="Активная аренда" action={`${activeRentals.length} предмета`} />
        <View style={styles.listGap}>
          {activeRentals.map((rental) => (
            <ActiveRentalCard
              key={rental.id}
              rental={rental}
              onOpenBox={handleOpenBox}
              onDetails={() => showStub("Детали заказа")}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader title="История аренды" />
        <View style={styles.historyCard}>
          {rentalHistory.map((item) => (
            <HistoryCard key={item.id} item={item} />
          ))}
          <Text style={styles.fullHistoryLink} onPress={() => showStub("История заказов")}>
            Смотреть всю историю
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Настройки" />
        <SettingsList items={profileMenuItems} onPress={handleMenuPress} />
      </View>

      <SupportCard />
    </ScreenContainer>
  );
}
