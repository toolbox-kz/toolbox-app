import { StyleSheet, Text, View } from "react-native";

import { colors } from "../../../constants";

export function AuthFooter() {
  return (
    <View style={styles.footer}>
      <View style={styles.separatorRow}>
        <View style={styles.separator} />
        <Text style={styles.proText}>ToolBox{"\n"}PRO</Text>
        <View style={styles.separator} />
      </View>
      <Text style={styles.copy}>
        © 2026 ToolBox Industrial Tool Sharing Ecosystem. Все права защищены.
      </Text>
    </View>
  );
}

export function AuthBottomDivider() {
  return (
    <View style={styles.bottomDivider}>
      <View style={styles.shortLine} />
      <View style={[styles.shortLine, styles.shortLineActive]} />
      <View style={styles.shortLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    gap: 28,
    paddingTop: 8,
  },
  separatorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  separator: {
    flex: 1,
    height: 1,
    backgroundColor: colors.divider,
  },
  proText: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 17,
    textAlign: "center",
  },
  copy: {
    color: colors.textSecondary,
    fontSize: 10,
    lineHeight: 14,
    textAlign: "center",
  },
  bottomDivider: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    paddingTop: 16,
  },
  shortLine: {
    width: 86,
    height: 3,
    borderRadius: 99,
    backgroundColor: colors.divider,
  },
  shortLineActive: {
    backgroundColor: "#FFD46E",
  },
});
