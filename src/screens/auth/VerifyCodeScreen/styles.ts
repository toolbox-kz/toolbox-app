import { StyleSheet } from "react-native";

import { colors } from "../../../constants";

export const styles = StyleSheet.create({
  content: {
    justifyContent: "flex-start",
    gap: 18,
    paddingBottom: 28,
  },
  hero: {
    minHeight: 164,
    borderRadius: 8,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#112033",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(3, 16, 35, 0.74)",
  },
  heroMark: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.buttonPrimary,
    marginBottom: 8,
  },
  heroTitle: {
    color: colors.surface,
    fontSize: 21,
    lineHeight: 26,
    fontWeight: "800",
  },
  heroText: {
    color: "rgba(255, 255, 255, 0.62)",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
  },
  card: {
    borderRadius: 8,
    paddingHorizontal: 26,
    paddingTop: 26,
    paddingBottom: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 18,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  codeRow: {
    flexDirection: "row",
    gap: 12,
    paddingTop: 10,
  },
  codeInput: {
    flex: 1,
    minHeight: 63,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.inputBackground,
    color: colors.textPrimary,
    fontSize: 32,
    fontWeight: "800",
    textAlign: "center",
  },
  codeInputError: {
    borderColor: colors.danger,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
    lineHeight: 18,
    textAlign: "center",
  },
  resendBlock: {
    alignItems: "center",
    gap: 3,
  },
  resendMuted: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  resendText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "700",
  },
  notice: {
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.border,
    backgroundColor: "rgba(255, 255, 255, 0.42)",
    flexDirection: "row",
    gap: 10,
    padding: 14,
  },
  noticeText: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 17,
  },
});
