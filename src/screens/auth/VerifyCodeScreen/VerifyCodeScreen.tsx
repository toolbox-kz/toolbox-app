import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useRef, useState } from "react";
import { Text, TextInput, View } from "react-native";

import { AppButton } from "../../../components/AppButton";
import { useAuth } from "../../../context/AuthContext";
import { colors } from "../../../constants";
import { RootStackParamList } from "../../../navigation/types";
import { getErrorMessage } from "../../../utils/errors";
import { ScreenContainer } from "../../shared/ScreenContainer/ScreenContainer";
import { styles } from "./styles";

type Props = NativeStackScreenProps<RootStackParamList, "VerifyCode">;

const CODE_LENGTH = 4;
const DEMO_VERIFICATION_CODE = "1234";

export function VerifyCodeScreen({ navigation, route }: Props) {
  const { signUp } = useAuth();
  const inputsRef = useRef<Array<TextInput | null>>([]);
  const [digits, setDigits] = useState<string[]>(Array.from({ length: CODE_LENGTH }, () => ""));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const code = digits.join("");
  const isDisabled = code.length !== CODE_LENGTH;

  const handleConfirm = async (submittedCode = code) => {
    if (isLoading) {
      return;
    }

    if (submittedCode.length !== CODE_LENGTH) {
      setError("Введите код подтверждения");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      if (!/^\d{4}$/.test(submittedCode.trim())) {
        throw new Error("Введите корректный 4-значный код");
      }

      if (submittedCode.trim() !== DEMO_VERIFICATION_CODE) {
        throw new Error("Неверный код подтверждения. Используйте код 1234");
      }

      await signUp({
        phone: route.params.phone,
        password: route.params.password,
      });

      navigation.reset({
        index: 0,
        routes: [
          {
            name: "MainTabs",
            params: route.params.redirectToTab
              ? { screen: route.params.redirectToTab }
              : { screen: "Profile" },
          },
        ],
      });
    } catch (registerError) {
      setError(getErrorMessage(registerError, "Не удалось завершить регистрацию"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangeDigit = (index: number, value: string) => {
    const nextValue = value.replace(/\D/g, "").slice(-1);

    setError("");
    setDigits((current) => {
      const next = [...current];
      next[index] = nextValue;

      if (nextValue && index < CODE_LENGTH - 1) {
        requestAnimationFrame(() => {
          inputsRef.current[index + 1]?.focus();
        });
      }

      const nextCode = next.join("");

      if (nextCode.length === CODE_LENGTH && next.every(Boolean)) {
        requestAnimationFrame(() => {
          void handleConfirm(nextCode);
        });
      }

      return next;
    });
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  return (
    <ScreenContainer scrollable contentStyle={styles.content}>
      <View style={styles.top}>
        <View style={styles.heading}>
          <Text style={styles.title}>Подтверждение номера</Text>
          <Text style={styles.subtitle}>
            Введите 4-значный код, чтобы завершить регистрацию и перейти в профиль.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Номер телефона</Text>
          <Text style={styles.infoValue}>{route.params.phone}</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.formHeader}>
            <Text style={styles.formLabel}>Код подтверждения</Text>
            <Text style={styles.formHint}>4 цифры</Text>
          </View>
          <View style={styles.codeRow}>
            {digits.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputsRef.current[index] = ref;
                }}
                value={digit}
                onChangeText={(value) => handleChangeDigit(index, value)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(index, nativeEvent.key)}
                style={[styles.codeInput, !!error && styles.codeInputError]}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                returnKeyType={index === CODE_LENGTH - 1 ? "done" : "next"}
                maxLength={1}
                autoFocus={index === 0}
                selectionColor={colors.textPrimary}
              />
            ))}
          </View>
          {!!error && <Text style={styles.error}>{error}</Text>}
        </View>
      </View>

      <View style={styles.bottom}>
        <AppButton
          title="Подтвердить"
          loading={isLoading}
          disabled={isDisabled}
          onPress={() => void handleConfirm()}
        />
      </View>
    </ScreenContainer>
  );
}
