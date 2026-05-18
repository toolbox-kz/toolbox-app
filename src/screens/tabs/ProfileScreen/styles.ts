import { StyleSheet } from "react-native";

import { colors } from "../../../constants";

export const styles = StyleSheet.create({
  content: {
    gap: 20,
  },
  centered: {
    justifyContent: "center",
  },
  profileCard: {
    borderRadius: 24,
    padding: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
  },
  profileName: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "600",
  },
  actions: {
    marginTop: "auto",
  },
  guestCard: {
    borderRadius: 28,
    padding: 22,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 14,
  },
  guestTitle: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "700",
  },
});
