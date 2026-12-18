import { StyleSheet, Text, View } from "react-native";

interface HeaderProps {
  totalCount: number;
  completedCount: number;
}

export function Header({ totalCount, completedCount }: HeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мої справи</Text>
      <Text style={styles.subtitle}>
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
    color: "#29352d",
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: "#78837b",
    fontSize: 14,
    marginTop: 5,
  },
});
