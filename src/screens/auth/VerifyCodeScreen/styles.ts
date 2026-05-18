import { StyleSheet } from "react-native";

import { colors } from "../../../constants";

export const styles = StyleSheet.create({
  content: {
    justifyContent: "space-between",
    gap: 24,
    paddingBottom: 28,
  },
  top: {
    gap: 24,
    paddingTop: 12,
  },
  heading: {
    gap: 10,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 30,
    fontWeight: "700",
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
  infoCard: {
    borderRadius: 22,
    padding: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
  },
  infoLabel: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.4,
  },
  infoValue: {
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: "600",
  },
  form: {
    gap: 16,
  },
  formHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  formLabel: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "600",
  },
  formHint: {
    color: colors.textMuted,
    fontSize: 12,
  },
  codeRow: {
    flexDirection: "row",
    gap: 12,
  },
  codeInput: {
    flex: 1,
    minHeight: 62,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBackground,
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
  },
  codeInputError: {
    borderColor: colors.danger,
  },
  error: {
    color: colors.danger,
    fontSize: 14,
    lineHeight: 20,
  },
  bottom: {
    paddingBottom: 8,
  },
});
