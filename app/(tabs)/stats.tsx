import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useTheme } from "../../context/ThemeContext";

type IconName = ComponentProps<typeof Ionicons>["name"];

interface StatCardProps {
  title: string;
  value: string;
  icon: IconName;
  color: string;
}

function StatCard({ title, value, icon, color }: StatCardProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={[styles.iconContainer, { backgroundColor: `${color}20` }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <Text style={[styles.cardValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.cardTitle, { color: colors.textMuted }]}>{title}</Text>
    </View>
  );
}

export default function StatsScreen() {
  const { colors } = useTheme();
  const stats = useQuery(api.todos.getStats);

  if (stats === undefined) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.heading, { color: colors.text }]}>Статистика</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Ваша продуктивність сьогодні
        </Text>

        <View style={styles.grid}>
          <StatCard title="Всього завдань" value={String(stats.total)} icon="albums-outline" color={colors.primary} />
          <StatCard title="Активні" value={String(stats.active)} icon="time-outline" color="#d89b55" />
          <StatCard title="Виконані" value={String(stats.completed)} icon="checkmark-circle-outline" color={colors.success} />
          <StatCard title="Прогрес" value={`${stats.percentage}%`} icon="trending-up-outline" color="#8a78c7" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  loadingContainer: { alignItems: "center", flex: 1, justifyContent: "center" },
  content: {
    alignSelf: "center",
    maxWidth: 560,
    paddingHorizontal: 22,
    paddingTop: 20,
    width: "100%",
  },
  heading: { fontSize: 28, fontWeight: "700" },
  subtitle: { fontSize: 14, marginBottom: 20, marginTop: 5 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    minHeight: 150,
    padding: 16,
    width: "48%",
  },
  iconContainer: {
    alignItems: "center",
    borderRadius: 12,
    height: 44,
    justifyContent: "center",
    marginBottom: 18,
    width: 44,
  },
  cardValue: { fontSize: 28, fontWeight: "700" },
  cardTitle: { fontSize: 13, marginTop: 4 },
});
