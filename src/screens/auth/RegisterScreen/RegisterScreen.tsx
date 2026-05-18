import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { Text, View } from "react-native";

import { AppButton } from "../../../components/AppButton";
import { AppInput } from "../../../components/AppInput";
import { RootStackParamList } from "../../../navigation/types";
import { isValidPhone, normalizePhone } from "../../../utils/phone";
import { ScreenContainer } from "../../shared/ScreenContainer/ScreenContainer";
import { styles } from "./styles";

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

export function RegisterScreen({ navigation, route }: Props) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const isDisabled = !phone.trim() || !password.trim();

  const handleContinue = () => {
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

    setError("");

    navigation.navigate("VerifyCode", {
      phone: normalizedPhone,
      password: password.trim(),
      redirectToTab: route.params?.redirectToTab,
    });
  };

  return (
    <ScreenContainer scrollable contentStyle={styles.content}>
      <View style={styles.top}>
        <View style={styles.heading}>
          <Text style={styles.title}>Создание аккаунта</Text>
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
            placeholder="Создайте пароль"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="newPassword"
            returnKeyType="done"
            onSubmitEditing={handleContinue}
          />
          {!!error && <Text style={styles.error}>{error}</Text>}
        </View>
      </View>

      <View style={styles.bottom}>
        <AppButton title="Продолжить" disabled={isDisabled} onPress={handleContinue} />
        <AppButton
          title="Уже есть аккаунт? Войти"
          variant="ghost"
          onPress={() =>
            navigation.replace("Login", {
              redirectToTab: route.params?.redirectToTab,
            })
          }
        />
      </View>
    </ScreenContainer>
  );
}
