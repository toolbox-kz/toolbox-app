import { StyleSheet } from "react-native";

import { colors } from "../../../constants";

export const styles = StyleSheet.create({
  content: {
    justifyContent: "center",
    gap: 24,
    paddingBottom: 28,
  },
  card: {
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingTop: 26,
    paddingBottom: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 16,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 25,
    lineHeight: 30,
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  form: {
    gap: 12,
    paddingTop: 8,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
    lineHeight: 18,
  },
  cardDivider: {
    height: 1,
    backgroundColor: colors.divider,
    marginTop: 4,
  },
  switchText: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  switchLink: {
    color: colors.brand,
    fontWeight: "800",
  },
});
