import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { Text, View } from "react-native";

import { AppButton } from "../../../components/AppButton";
import { AppInput } from "../../../components/AppInput";
import { useAuth } from "../../../context/AuthContext";
import { RootStackParamList } from "../../../navigation/types";
import { getErrorMessage } from "../../../utils/errors";
import { isValidPhone, normalizePhone } from "../../../utils/phone";
import { ScreenContainer } from "../../shared/ScreenContainer/ScreenContainer";
import { styles } from "./styles";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export function LoginScreen({ navigation, route }: Props) {
  const { signIn } = useAuth();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const isDisabled = !phone.trim() || !password.trim();

  const handleLogin = async () => {
    if (isDisabled) {
      setError("Заполните номер телефона и пароль");
      return;
    }

    const normalizedPhone = normalizePhone(phone);

    if (!isValidPhone(normalizedPhone)) {
      setError("Введите корректный номер телефона в международном формате");
      return;
    }

    if (password.trim().length < 8) {
      setError("Пароль должен содержать минимум 8 символов");
      return;
    }




    setIsLoading(true);
    setError("");

    try {
      await signIn({
        phone: normalizedPhone,
        password: password.trim(),
      });

      navigation.reset({
        index: 0,
        routes: [
          {
            name: "MainTabs",
            params: route.params?.redirectToTab
              ? { screen: route.params.redirectToTab }
              : { screen: "Profile" },
          },
        ],
      });
    } catch (loginError) {
      setError(getErrorMessage(loginError, "Не удалось выполнить вход"));
    } finally {
      setIsLoading(false);
    }
  };


  
  return (
    <ScreenContainer scrollable contentStyle={styles.content}>
      <View style={styles.top}>
        <View style={styles.heading}>
          <Text style={styles.title}>Вход в аккаунт</Text>
        </View>

        <View style={styles.form}>
          <AppInput
            label="Номер телефона"
            placeholder="+7 700 000 00 00"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="telephoneNumber"
          />
          <AppInput
            label="Пароль"
            hint="Минимум 8 символов"
            placeholder="Введите пароль"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="password"
            returnKeyType="done"
            onSubmitEditing={() => void handleLogin()}
          />
          {!!error && <Text style={styles.error}>{error}</Text>}
        </View>
      </View>

      <View style={styles.bottom}>
        <AppButton
          title="Войти"
          loading={isLoading}
          disabled={isDisabled}
          onPress={() => void handleLogin()}
        />
        <AppButton
          title="Нет аккаунта? Регистрация"
          variant="ghost"
          onPress={() =>
            navigation.replace("Register", {
              redirectToTab: route.params?.redirectToTab,
            })
          }
        />
      </View>
    </ScreenContainer>
  );
}
