import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { colors } from "../../../constants";

type AuthLogoProps = {
  centered?: boolean;
  compact?: boolean;
};

export function AuthLogo({ centered = false, compact = false }: AuthLogoProps) {
  return (
    <View style={[styles.logo, centered && styles.logoCentered]}>
      <Ionicons
        name="construct"
        size={compact ? 22 : 20}
        color={centered ? colors.brand : colors.textPrimary}
      />
      <Text style={[styles.logoText, centered && styles.logoTextCentered]}>ToolBox</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  logoCentered: {
    justifyContent: "center",
  },
  logoText: {
    color: colors.brandDark,
    fontSize: 20,
    fontWeight: "800",
  },
  logoTextCentered: {
    fontSize: 21,
  },
});
