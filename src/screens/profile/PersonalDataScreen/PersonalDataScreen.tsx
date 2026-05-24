import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { Alert, Image, Pressable, Text, View } from "react-native";

import { AppButton } from "../../../components/AppButton";
import { AppInput } from "../../../components/AppInput";
import { colors } from "../../../constants";
import { useAuth } from "../../../context/AuthContext";
import { RootStackParamList } from "../../../navigation/types";
import { getErrorMessage } from "../../../utils/errors";
import { ScreenContainer } from "../../shared/ScreenContainer/ScreenContainer";
import { styles } from "./styles";

type Props = NativeStackScreenProps<RootStackParamList, "PersonalData">;

export function PersonalDataScreen({ navigation }: Props) {
  const { user, updateProfile } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl ?? "");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const handleVerify = () => {
    Alert.alert(
      "Верификация",
      "Пока это заглушка. Позже здесь будет загрузка документов и проверка аккаунта.",
    );
  };

  const handleSave = async () => {
    const trimmedName = fullName.trim();
    const trimmedPhotoUrl = photoUrl.trim();
    const trimmedPassword = password.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setError("Введите имя и фамилию");
      return;
    }

    if (trimmedPassword && trimmedPassword.length < 8) {
      setError("Новый пароль должен содержать минимум 8 символов");
      return;
    }

    if (trimmedPassword !== passwordConfirm.trim()) {
      setError("Пароли не совпадают");
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      await updateProfile({
        fullName: trimmedName,
        photoUrl: trimmedPhotoUrl || null,
        password: trimmedPassword || undefined,
      });
      navigation.goBack();
    } catch (saveError) {
      setError(getErrorMessage(saveError, "Не удалось сохранить данные"));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ScreenContainer scrollable contentStyle={styles.content}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={colors.textPrimary} />
        </Pressable>
        <View>
          <Text style={styles.title}>Личные данные</Text>
          <Text style={styles.subtitle}>Профиль, фото, пароль и статус проверки</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            {photoUrl.trim() ? (
              <Image source={{ uri: photoUrl.trim() }} style={styles.avatarImage} />
            ) : (
              <Ionicons name="person" size={38} color={colors.textMuted} />
            )}
          </View>
          <View style={styles.avatarTextBlock}>
            <Text style={styles.avatarTitle}>Фото профиля</Text>
            <Text style={styles.avatarText}>Пока можно указать ссылку на изображение.</Text>
          </View>
        </View>

        <AppInput
          label="Имя и фамилия"
          placeholder="Иван Иванов"
          value={fullName}
          onChangeText={(value) => {
            setFullName(value);
            setError("");
          }}
          autoCapitalize="words"
          autoCorrect={false}
          textContentType="name"
        />
        <AppInput
          label="Фото"
          placeholder="https://example.com/photo.jpg"
          value={photoUrl}
          onChangeText={(value) => {
            setPhotoUrl(value);
            setError("");
          }}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
        />
      </View>

      <View style={styles.card}>
        <View style={styles.verificationRow}>
          <View>
            <Text style={styles.cardTitle}>Верификация</Text>
            <Text style={styles.cardText}>
              Статус: {user?.isVerified ? "подтверждена" : "не пройдена"}
            </Text>
          </View>
          <Pressable style={styles.verifyButton} onPress={handleVerify}>
            <Text style={styles.verifyButtonText}>
              {user?.isVerified ? "Проверено" : "Пройти"}
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Смена пароля</Text>
        <Text style={styles.cardText}>Оставьте поля пустыми, если пароль менять не нужно.</Text>
        <AppInput
          label="Новый пароль"
          placeholder="••••••••"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            setError("");
          }}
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
          onChangeText={(value) => {
            setPasswordConfirm(value);
            setError("");
          }}
          leftIcon="lock-closed-outline"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="newPassword"
        />
      </View>

      {!!error && <Text style={styles.error}>{error}</Text>}

      <AppButton
        title="Сохранить"
        iconRight="checkmark"
        loading={isSaving}
        onPress={() => void handleSave()}
      />
    </ScreenContainer>
  );
}
