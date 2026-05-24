import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useRef, useState } from "react";
import { Text, TextInput, View } from "react-native";

import { AppButton } from "../../../components/AppButton";
import { colors } from "../../../constants";
import { useAuth } from "../../../context/AuthContext";
import { RootStackParamList } from "../../../navigation/types";
import { getErrorMessage } from "../../../utils/errors";
import { ScreenContainer } from "../../shared/ScreenContainer/ScreenContainer";
import { AuthLogo } from "../components/AuthLogo";
import { styles } from "./styles";

type Props = NativeStackScreenProps<RootStackParamList, "VerifyCode">;

const CODE_LENGTH = 4;
const DEMO_VERIFICATION_CODE = "1234";

const maskPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  const lastTwo = digits.slice(-2).padStart(2, "0");
  const first = digits.slice(1, 4) || "999";

  return `+7 (${first}) •••-••-${lastTwo}`;
};

export function VerifyCodeScreen({ navigation, route }: Props) {
  const { signIn, signUp, resetPassword } = useAuth();
  const inputsRef = useRef<Array<TextInput | null>>([]);
  const [digits, setDigits] = useState<string[]>(Array.from({ length: CODE_LENGTH }, () => ""));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const code = digits.join("");
  const isDisabled = code.length !== CODE_LENGTH;

  const titleByMode = {
    login: "Подтверждение номера",
    register: "Подтверждение номера",
    "reset-password": "Сброс пароля",
  } satisfies Record<typeof route.params.mode, string>;

  const subtitleByMode = {
    login: "Подтверждение доступа к аккаунту",
    register: "Код подтверждения регистрации",
    "reset-password": "Подтверждение восстановления доступа",
  } satisfies Record<typeof route.params.mode, string>;

  const handleSuccessNavigation = () => {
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
  };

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
      const normalizedCode = submittedCode.trim();

      if (!/^\d{4}$/.test(normalizedCode)) {
        throw new Error("Введите корректный 4-значный код");
      }

      if (normalizedCode !== DEMO_VERIFICATION_CODE) {
        throw new Error("Неверный код подтверждения. Используйте код 1234");
      }

      const payload = {
        phone: route.params.phone,
        password: route.params.password,
        code: normalizedCode,
        fullName: route.params.fullName,
      };

      if (route.params.mode === "register") {
        await signUp(payload);
      } else if (route.params.mode === "reset-password") {
        await resetPassword(payload);
      } else {
        await signIn(payload);
      }

      handleSuccessNavigation();
    } catch (authError) {
      setError(getErrorMessage(authError, "Не удалось подтвердить код"));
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
      <AuthLogo />

      <View style={styles.hero}>
        <View style={styles.heroOverlay} />
        <View style={styles.heroMark}>
          <Ionicons name="shield-checkmark" size={24} color={colors.brandDark} />
        </View>
        <Text style={styles.heroTitle}>Безопасность</Text>
        <Text style={styles.heroText}>{subtitleByMode[route.params.mode]}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{titleByMode[route.params.mode]}</Text>
        <Text style={styles.subtitle}>Код отправлен на номер {maskPhone(route.params.phone)}</Text>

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
              scrollEnabled={false}
              selectionColor={colors.textPrimary}
            />
          ))}
        </View>
        {!!error && <Text style={styles.error}>{error}</Text>}

        <AppButton
          title="Подтвердить"
          iconRight="chevron-forward"
          loading={isLoading}
          disabled={isDisabled}
          onPress={() => void handleConfirm()}
        />

        <View style={styles.resendBlock}>
          <Text style={styles.resendMuted}>Не получили код?</Text>
          <Text style={styles.resendText}>Отправить код повторно (00:00)</Text>
        </View>
      </View>

      <View style={styles.notice}>
        <Ionicons name="information-circle-outline" size={18} color={colors.textSecondary} />
        <Text style={styles.noticeText}>
          Если SMS не приходит в течение 5 минут, убедитесь, что телефон находится в зоне действия сети,
          или свяжитесь с поддержкой ToolBox.
        </Text>
      </View>
    </ScreenContainer>
  );
}
