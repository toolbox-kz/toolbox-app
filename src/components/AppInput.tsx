import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../constants";

type AppInputProps = TextInputProps & {
  label: string;
  hint?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  onHintPress?: () => void;
};

export function AppInput({
  label,
  hint,
  error,
  leftIcon,
  onHintPress,
  ...props
}: AppInputProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        {!!hint &&
          (onHintPress ? (
            <Pressable onPress={onHintPress} hitSlop={8}>
              <Text style={[styles.hint, styles.hintAction]}>{hint}</Text>
            </Pressable>
          ) : (
            <Text style={styles.hint}>{hint}</Text>
          ))}
      </View>
      <View style={[styles.inputFrame, !!error && styles.inputError]}>
        {!!leftIcon && (
          <Ionicons name={leftIcon} size={18} color={colors.textMuted} style={styles.icon} />
        )}
        <TextInput
          placeholderTextColor={colors.textMuted}
          selectionColor={colors.textPrimary}
          style={[styles.input, !!leftIcon && styles.inputWithIcon]}
          {...props}
        />
      </View>
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "600",
  },
  hint: {
    color: colors.textMuted,
    fontSize: 12,
  },
  hintAction: {
    color: colors.brand,
    fontWeight: "600",
  },
  inputFrame: {
    minHeight: 56,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBackground,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    minHeight: 54,
    padding: 0,
    color: colors.textPrimary,
    fontSize: 16,
  },
  inputWithIcon: {
    minWidth: 0,
  },
  inputError: {
    borderColor: colors.danger,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
    lineHeight: 18,
  },
});
