import { StyleSheet } from "react-native";

import { colors } from "../../../constants";

export const styles = StyleSheet.create({
  content: {
    justifyContent: "space-between",
    gap: 24,
    paddingBottom: 20,
  },
  top: {
    gap: 28,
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
  form: {
    gap: 18,
  },
  error: {
    color: colors.danger,
    fontSize: 14,
    lineHeight: 20,
  },
  bottom: {
    gap: 10,
    paddingTop: 16,
    paddingBottom: 8,
  },
});
