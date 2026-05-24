import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import { AppButton } from "../../../components/AppButton";
import { AppInput } from "../../../components/AppInput";
import { colors } from "../../../constants";
import { RootStackParamList } from "../../../navigation/types";
import {
  PHONE_INPUT_MAX_LENGTH,
  PHONE_INPUT_PREFIX,
  formatPhoneInput,
  isValidPhone,
  normalizePhone,
} from "../../../utils/phone";
import { ScreenContainer } from "../../shared/ScreenContainer/ScreenContainer";
import { AuthBottomDivider } from "../components/AuthFooter";
import { AuthLogo } from "../components/AuthLogo";
import { styles } from "./styles";

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

export function RegisterScreen({ navigation, route }: Props) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState(PHONE_INPUT_PREFIX);
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [isAgreementAccepted, setIsAgreementAccepted] = useState(false);
  const [error, setError] = useState("");

  const isPhoneValid = isValidPhone(phone);
  const isDisabled =
    !fullName.trim() ||
    !isPhoneValid ||
    !password.trim() ||
    !passwordConfirm.trim() ||
    !isAgreementAccepted;

  const handlePhoneChange = (value: string) => {
    setPhone(formatPhoneInput(value));
    setError("");
  };

  const handleContinue = () => {
    if (!fullName.trim()) {
      setError("Введите ФИО");
      return;
    }

    if (!isPhoneValid) {
      setError("Введите номер в формате +7 777 777 77 77");
      return;
    }

    if (!password.trim() || !passwordConfirm.trim()) {
      setError("Введите пароль и подтверждение");
      return;
    }

    if (!isAgreementAccepted) {
      setError("Подтвердите согласие с условиями");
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

    if (password.trim() !== passwordConfirm.trim()) {
      setError("Пароли не совпадают");
      return;
    }

    setError("");

    navigation.navigate("VerifyCode", {
      mode: "register",
      phone: normalizedPhone,
      password: password.trim(),
      fullName: fullName.trim(),
      redirectToTab: route.params?.redirectToTab,
    });
  };

  return (
    <ScreenContainer scrollable contentStyle={styles.content}>
      <AuthLogo centered compact />

      <View style={styles.card}>
        <Text style={styles.title}>Регистрация (SMS)</Text>
        <Text style={styles.subtitle}>
          Присоединяйтесь к сообществу шеринга. Мы отправим код подтверждения на ваш номер телефона.
        </Text>

        <View style={styles.form}>
          <AppInput
            label="ФИО"
            placeholder="Иван Иванов"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
            autoCorrect={false}
            textContentType="name"
          />
          <AppInput
            label="Номер телефона"
            placeholder="+7 777 777 77 77"
            value={phone}
            onChangeText={handlePhoneChange}
            keyboardType="phone-pad"
            maxLength={PHONE_INPUT_MAX_LENGTH}
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="telephoneNumber"
          />
          <AppInput
            label="Пароль"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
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
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="newPassword"
            returnKeyType="done"
            onSubmitEditing={handleContinue}
          />

          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: isAgreementAccepted }}
            style={styles.agreement}
            onPress={() => setIsAgreementAccepted((value) => !value)}
            hitSlop={8}
          >
            <View style={[styles.checkbox, isAgreementAccepted && styles.checkboxChecked]}>
              {isAgreementAccepted ? (
                <Ionicons name="checkmark" size={13} color={colors.surface} />
              ) : null}
            </View>
            <Text style={styles.agreementText}>
              Я согласен с{" "}
              <Text style={styles.link}>условиями использования</Text> и{" "}
              <Text style={styles.link}>политикой конфиденциальности</Text>
            </Text>
          </Pressable>

          {!!error && <Text style={styles.error}>{error}</Text>}
        </View>

        <AppButton
          title="Зарегистрироваться"
          iconRight="arrow-forward"
          disabled={isDisabled}
          onPress={handleContinue}
        />

        <View style={styles.cardDivider} />
        <Text style={styles.switchText}>
          Уже есть аккаунт?{" "}
          <Text
            style={styles.switchLink}
            onPress={() =>
              navigation.replace("Login", {
                redirectToTab: route.params?.redirectToTab,
              })
            }
          >
            Войти
          </Text>
        </Text>
      </View>

      <AuthBottomDivider />
    </ScreenContainer>
  );
}
