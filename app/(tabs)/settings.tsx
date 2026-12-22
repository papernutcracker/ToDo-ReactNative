import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../context/ThemeContext";
import { useTodos } from "../../context/TodoContext";

export default function SettingsScreen() {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const { todos, clearCompleted, clearAll } = useTodos();
  const completedCount = todos.filter((todo) => todo.completed).length;

  const confirmClearCompleted = () => {
    if (completedCount === 0) {
      Alert.alert("Немає виконаних завдань", "У списку немає завершених справ.");
      return;
    }
    Alert.alert(
      "Очистити виконані",
      "Видалити всі завершені завдання?",
      [
        { text: "Скасувати", style: "cancel" },
        { text: "Видалити", style: "destructive", onPress: () => void clearCompleted() },
      ],
    );
  };

  const confirmClearAll = () => {
    if (todos.length === 0) {
      Alert.alert("Список порожній", "Видаляти нічого.");
      return;
    }
    Alert.alert(
      "Видалити всі завдання",
      "Цю дію неможливо скасувати.",
      [
        { text: "Скасувати", style: "cancel" },
        { text: "Видалити всі", style: "destructive", onPress: () => void clearAll() },
      ],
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
