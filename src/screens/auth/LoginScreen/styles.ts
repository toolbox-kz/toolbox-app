import { StyleSheet } from "react-native";

import { colors } from "../../../constants";

export const styles = StyleSheet.create({
  content: {
    justifyContent: "space-between",
    gap: 20,
    paddingBottom: 28,
  },
  card: {
    borderRadius: 8,
    paddingHorizontal: 26,
    paddingTop: 28,
    paddingBottom: 24,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 18,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 28,
    lineHeight: 32,
    fontWeight: "800",
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  form: {
    gap: 15,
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
    marginTop: 8,
  },
  switchText: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
  },
  switchLink: {
    color: colors.brand,
    fontWeight: "700",
  },
});
