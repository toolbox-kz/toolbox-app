import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { Text, View } from "react-native";

import { AppButton } from "../../../components/AppButton";
import { AppInput } from "../../../components/AppInput";
import { RootStackParamList } from "../../../navigation/types";
import {
  PHONE_INPUT_MAX_LENGTH,
  PHONE_INPUT_PREFIX,
  formatPhoneInput,
  isValidPhone,
  normalizePhone,
} from "../../../utils/phone";
import { ScreenContainer } from "../../shared/ScreenContainer/ScreenContainer";
import { AuthFooter } from "../components/AuthFooter";
import { AuthLogo } from "../components/AuthLogo";
import { styles } from "./styles";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export function LoginScreen({ navigation, route }: Props) {
  const [phone, setPhone] = useState(PHONE_INPUT_PREFIX);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const isPhoneValid = isValidPhone(phone);
  const isDisabled = !isPhoneValid || !password.trim();

  const handlePhoneChange = (value: string) => {
    setPhone(formatPhoneInput(value));
    setError("");
  };

  const handleLogin = () => {
    if (!isPhoneValid) {
      setError("Введите номер в формате +7 777 777 77 77");
      return;
    }

    if (!password.trim()) {
      setError("Введите пароль");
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

    setError("");
    navigation.navigate("VerifyCode", {
      mode: "login",
      phone: normalizedPhone,
      password: password.trim(),
      redirectToTab: route.params?.redirectToTab,
    });
  };

  return (
    <ScreenContainer scrollable contentStyle={styles.content}>
      <AuthLogo />

      <View style={styles.card}>
        <Text style={styles.title}>Авторизация{"\n"}(SMS)</Text>
        <Text style={styles.subtitle}>
          Войдите по номеру телефона, чтобы получить доступ к профессиональному инструменту
        </Text>

        <View style={styles.form}>
          <AppInput
            label="Номер телефона"
            placeholder="+7 700 043 43 43"
            value={phone}
            onChangeText={handlePhoneChange}
            leftIcon="call-outline"
            keyboardType="phone-pad"
            maxLength={PHONE_INPUT_MAX_LENGTH}
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="telephoneNumber"
          />
          <AppInput
            label="Password"
            hint="Забыли пароль?"
            onHintPress={() =>
              navigation.navigate("ForgotPassword", {
                redirectToTab: route.params?.redirectToTab,
              })
            }
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            leftIcon="lock-closed-outline"
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="password"
            returnKeyType="done"
            onSubmitEditing={handleLogin}
          />
          {!!error && <Text style={styles.error}>{error}</Text>}
        </View>

        <AppButton
          title="Войти"
          iconRight="log-in-outline"
          disabled={isDisabled}
          onPress={handleLogin}
        />

        <View style={styles.cardDivider} />
        <Text style={styles.switchText}>
          Еще нет аккаунта?{" "}
          <Text
            style={styles.switchLink}
            onPress={() =>
              navigation.replace("Register", {
                redirectToTab: route.params?.redirectToTab,
              })
            }
          >
            Зарегистрироваться
          </Text>
        </Text>
      </View>

      <AuthFooter />
    </ScreenContainer>
  );
}
