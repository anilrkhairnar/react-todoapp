import { Colors } from "@/src/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function EmptyState({
  icon = "checkmark-done-outline",
  title,
  subtitle,
}) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={80} color={Colors.border} />
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 120,
    paddingHorizontal: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: "500",
    color: Colors.textSecondary,
    marginTop: 24,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textTertiary,
    marginTop: 8,
    textAlign: "center",
  },
});
