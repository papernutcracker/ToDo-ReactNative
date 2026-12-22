import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

interface HeaderProps {
  totalCount: number;
  completedCount: number;
}

export function Header({ totalCount, completedCount }: HeaderProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Мої справи</Text>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>
        {totalCount === 0
          ? "Додайте перше завдання"
          : `${completedCount} з ${totalCount} виконано`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 5,
  },
});
