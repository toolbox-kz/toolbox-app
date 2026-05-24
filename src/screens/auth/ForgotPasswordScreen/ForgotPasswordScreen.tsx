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
import { AuthLogo } from "../components/AuthLogo";
import { AuthBottomDivider } from "../components/AuthFooter";
import { styles } from "./styles";

type Props = NativeStackScreenProps<RootStackParamList, "ForgotPassword">;

export function ForgotPasswordScreen({ navigation, route }: Props) {
  const [phone, setPhone] = useState(PHONE_INPUT_PREFIX);
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState("");

  const isPhoneValid = isValidPhone(phone);
  const isDisabled = !isPhoneValid || !password.trim() || !passwordConfirm.trim();

  const handlePhoneChange = (value: string) => {
    setPhone(formatPhoneInput(value));
    setError("");
  };

  const handleContinue = () => {
    if (!isPhoneValid) {
      setError("Введите номер в формате +7 700 043 43 43");
      return;
    }

    if (!password.trim() || !passwordConfirm.trim()) {
      setError("Введите новый пароль и подтверждение");
      return;
    }

    const normalizedPhone = normalizePhone(phone);

    if (!isValidPhone(normalizedPhone)) {
      setError("Введите корректный номер телефона");
      return;
    }

    if (password.trim().length < 8) {
      setError("Пароль должен содержать минимум 8 символов");
      return;
    }

    if (password.trim() !== passwordConfirm.trim()) {
      setError("Пароли не совпадают");
      return;
    }

    setError("");
    navigation.navigate("VerifyCode", {
      mode: "reset-password",
      phone: normalizedPhone,
      password: password.trim(),
      redirectToTab: route.params?.redirectToTab,
    });
  };

  return (
    <ScreenContainer scrollable contentStyle={styles.content}>
      <AuthLogo centered compact />

      <View style={styles.card}>
        <Text style={styles.title}>Восстановление пароля</Text>
        <Text style={styles.subtitle}>
          Мы отправим SMS-код на ваш номер. Для проверки используйте код 1234.
        </Text>

        <View style={styles.form}>
          <AppInput
            label="Номер телефона"
            placeholder="+7 777 777 77 77"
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
            label="Новый пароль"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            leftIcon="lock-closed-outline"
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="newPassword"
          />
          <AppInput
            label="Подтверждение"
            placeholder="••••••••"
            value={passwordConfirm}
            onChangeText={setPasswordConfirm}
            leftIcon="lock-closed-outline"
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="newPassword"
            returnKeyType="done"
            onSubmitEditing={handleContinue}
          />
          {!!error && <Text style={styles.error}>{error}</Text>}
        </View>

        <AppButton
          title="Получить SMS"
          iconRight="arrow-forward"
          disabled={isDisabled}
          onPress={handleContinue}
        />

        <View style={styles.cardDivider} />
        <Text style={styles.switchText}>
          Вспомнили пароль?{" "}
          <Text
            style={styles.switchLink}
            onPress={() => navigation.replace("Login", { redirectToTab: route.params?.redirectToTab })}
          >
            Войти
          </Text>
        </Text>
      </View>

      <AuthBottomDivider />
    </ScreenContainer>
  );
}
