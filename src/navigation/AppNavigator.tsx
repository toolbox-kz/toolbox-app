import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator, NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { ActivityIndicator, Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "../constants";
import { useAuth } from "../context/AuthContext";
import { ForgotPasswordScreen } from "../screens/auth/ForgotPasswordScreen/ForgotPasswordScreen";
import { LoginScreen } from "../screens/auth/LoginScreen/LoginScreen";
import { RegisterScreen } from "../screens/auth/RegisterScreen/RegisterScreen";
import { VerifyCodeScreen } from "../screens/auth/VerifyCodeScreen/VerifyCodeScreen";
import { PersonalDataScreen } from "../screens/profile/PersonalDataScreen/PersonalDataScreen";
import { CatalogScreen } from "../screens/tabs/CatalogScreen/CatalogScreen";
import { ProfileScreen } from "../screens/tabs/ProfileScreen/ProfileScreen";
import { RentalsScreen } from "../screens/tabs/RentalsScreen/RentalsScreen";
import { MainTabParamList, RootStackParamList } from "./types";

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabsNavigator() {
  const { isAuthenticated } = useAuth();
  const rootNavigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [isRentalsPromptVisible, setIsRentalsPromptVisible] = useState(false);

  return (
    <>
      <Tab.Navigator
        initialRouteName="Catalog"
        screenOptions={({ route }) => ({
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.textPrimary,
          headerShadowVisible: false,
          headerTitleStyle: {
            fontWeight: "600",
          },
          sceneStyle: {
            backgroundColor: colors.background,
          },
          tabBarActiveTintColor: colors.textPrimary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: {
            height: 72,
            paddingTop: 10,
            paddingBottom: 10,
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "600",
          },
          tabBarIcon: ({ color, size, focused }) => {
            const iconMap: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
              Catalog: focused ? "grid" : "grid-outline",
              Rentals: focused ? "document-text" : "document-text-outline",
              Profile: focused ? "person-circle" : "person-circle-outline",
            };

            return <Ionicons name={iconMap[route.name]} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Catalog" component={CatalogScreen} options={{ title: "Каталог" }} />
        <Tab.Screen
          name="Rentals"
          component={RentalsScreen}
          listeners={{
            tabPress: (event) => {
              if (!isAuthenticated) {
                event.preventDefault();
                setIsRentalsPromptVisible(true);
              }
            },
          }}
          options={{ title: "Аренды" }}
        />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: "Профиль" }} />
      </Tab.Navigator>

      <Modal
        visible={isRentalsPromptVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setIsRentalsPromptVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setIsRentalsPromptVisible(false)} />
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Нужно войти или зарегистрироваться</Text>
            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={() => {
                  setIsRentalsPromptVisible(false);
                  rootNavigation.navigate("Login", { redirectToTab: "Rentals" });
                }}
              >
                <Text style={styles.modalButtonPrimaryText}>Войти</Text>
              </Pressable>
              <Pressable
                style={[styles.modalButton, styles.modalButtonSecondary]}
                onPress={() => {
                  setIsRentalsPromptVisible(false);
                  rootNavigation.navigate("Register", { redirectToTab: "Rentals" });
                }}
              >
                <Text style={styles.modalButtonSecondaryText}>Регистрация</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

export function AppNavigator() {
  const { isLoading } = useAuth();

  return (
    <View style={styles.container}>
      <RootStack.Navigator
        initialRouteName="MainTabs"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.textPrimary,
          headerShadowVisible: false,
          headerTitleStyle: {
            fontWeight: "600",
          },
          contentStyle: {
            backgroundColor: colors.background,
          },
          animation: "slide_from_right",
        }}
      >
        <RootStack.Screen
          name="MainTabs"
          component={MainTabsNavigator}
          options={{ headerShown: false }}
        />
        <RootStack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false, presentation: "modal" }}
        />
        <RootStack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ headerShown: false, presentation: "modal" }}
        />
        <RootStack.Screen
          name="ForgotPassword"
          component={ForgotPasswordScreen}
          options={{ headerShown: false, presentation: "modal" }}
        />
        <RootStack.Screen
          name="VerifyCode"
          component={VerifyCodeScreen}
          options={{ headerShown: false, presentation: "modal" }}
        />
        <RootStack.Screen
          name="PersonalData"
          component={PersonalDataScreen}
          options={{ headerShown: false }}
        />
      </RootStack.Navigator>

      {isLoading ? (
        <View style={styles.loaderOverlay} pointerEvents="auto">
          <ActivityIndicator size="large" color={colors.textPrimary} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(246, 245, 243, 0.94)",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(31, 29, 26, 0.18)",
  },
  modalCard: {
    borderRadius: 28,
    padding: 24,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 16,
  },
  modalTitle: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 28,
    textAlign: "center",
  },
  modalActions: {
    gap: 10,
  },
  modalButton: {
    minHeight: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  modalButtonPrimary: {
    backgroundColor: colors.buttonPrimary,
  },
  modalButtonSecondary: {
    backgroundColor: colors.buttonSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  modalButtonPrimaryText: {
    color: colors.buttonText,
    fontSize: 16,
    fontWeight: "600",
  },
  modalButtonSecondaryText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: "600",
  },
});
