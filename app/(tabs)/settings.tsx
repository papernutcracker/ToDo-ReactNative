import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useTheme } from "../../context/ThemeContext";

function showMessage(title: string, message: string) {
  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
}

function confirmAction(title: string, message: string, onConfirm: () => void) {
  if (Platform.OS === "web") {
    if (window.confirm(`${title}\n\n${message}`)) {
      onConfirm();
    }
    return;
  }

  Alert.alert(title, message, [
    { text: "Скасувати", style: "cancel" },
    { text: "Видалити", style: "destructive", onPress: onConfirm },
  ]);
}

export default function SettingsScreen() {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const todos = useQuery(api.todos.getTodos);
  const clearCompleted = useMutation(api.todos.clearCompleted);
  const clearAll = useMutation(api.todos.clearAll);
  const [isClearing, setIsClearing] = useState(false);
  const completedCount =
    todos?.filter((todo) => todo.isCompleted).length ?? 0;

  const runClear = async (action: () => Promise<{ deletedCount: number }>) => {
    setIsClearing(true);
    try {
      const result = await action();
      showMessage("Успішно", `Видалено ${result.deletedCount} завдань`);
    } catch (error) {
      console.error("Не вдалося видалити завдання:", error);
      showMessage("Помилка", "Не вдалося видалити завдання. Спробуйте ще раз.");
    } finally {
      setIsClearing(false);
    }
  };

  const confirmClearCompleted = () => {
    if (!todos) {
      showMessage("Зачекайте", "Завдання ще завантажуються.");
      return;
    }
    if (completedCount === 0) {
      showMessage("Немає виконаних завдань", "У списку немає завершених справ.");
      return;
    }
    confirmAction(
      "Очистити виконані",
      "Видалити всі завершені завдання?",
      () => void runClear(() => clearCompleted({})),
    );
  };

  const confirmClearAll = () => {
    if (!todos) {
      showMessage("Зачекайте", "Завдання ще завантажуються.");
      return;
    }
    if (todos.length === 0) {
      showMessage("Список порожній", "Видаляти нічого.");
      return;
    }
    confirmAction(
      "Видалити всі завдання",
      "Цю дію неможливо скасувати.",
      () => void runClear(() => clearAll({})),
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.heading, { color: colors.text }]}>Налаштування</Text>

        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.themeRow}>
            <View style={[styles.iconContainer, { backgroundColor: colors.bg }]}>
              <Ionicons
                name={isDarkMode ? "moon" : "sunny"}
                size={24}
                color={isDarkMode ? "#79b695" : "#d89b55"}
              />
            </View>
            <View style={styles.themeText}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {isDarkMode ? "Темна тема" : "Світла тема"}
              </Text>
              <Text style={[styles.sectionSubtitle, { color: colors.textMuted }]}>
                Змінити оформлення додатку
              </Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={() => void toggleTheme()}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        <Text style={[styles.groupTitle, { color: colors.textMuted }]}>Керування завданнями</Text>
        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <TouchableOpacity
            accessibilityRole="button"
            style={styles.actionRow}
            onPress={confirmClearCompleted}
            disabled={isClearing}
          >
            <Ionicons name="checkmark-done-outline" size={22} color={colors.success} />
            <Text style={[styles.actionText, { color: colors.text }]}>Очистити виконані</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <TouchableOpacity
            accessibilityRole="button"
            style={styles.actionRow}
            onPress={confirmClearAll}
            disabled={isClearing}
          >
            <Ionicons name="trash-outline" size={22} color={colors.danger} />
            <Text style={[styles.actionText, { color: colors.danger }]}>Видалити всі завдання</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        <Text style={[styles.groupTitle, { color: colors.textMuted }]}>Про додаток</Text>
        <View style={[styles.section, styles.about, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Todo App 2.0</Text>
          <Text style={[styles.sectionSubtitle, { color: colors.textMuted }]}>v2.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: {
    alignSelf: "center",
    maxWidth: 560,
    paddingHorizontal: 22,
    paddingTop: 20,
    width: "100%",
  },
  heading: { fontSize: 28, fontWeight: "700", marginBottom: 20 },
  section: { borderRadius: 16, borderWidth: 1, paddingHorizontal: 14 },
  themeRow: { alignItems: "center", flexDirection: "row", minHeight: 82 },
  iconContainer: {
    alignItems: "center",
    borderRadius: 12,
    height: 44,
    justifyContent: "center",
    marginRight: 12,
    width: 44,
  },
  themeText: { flex: 1 },
  sectionTitle: { fontSize: 16, fontWeight: "600" },
  sectionSubtitle: { fontSize: 13, marginTop: 3 },
  groupTitle: { fontSize: 13, marginBottom: 8, marginTop: 22 },
  actionRow: { alignItems: "center", flexDirection: "row", minHeight: 58 },
  actionText: { flex: 1, fontSize: 15, marginLeft: 12 },
  divider: { height: 1 },
  about: { justifyContent: "center", minHeight: 72 },
});
