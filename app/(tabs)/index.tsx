import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../../components/Header";
import { TodoForm } from "../../components/TodoForm";
import { TodoList } from "../../components/TodoList";
import { useTheme } from "../../context/ThemeContext";
import { useTodos } from "../../context/TodoContext";

export default function TasksScreen() {
  const { colors } = useTheme();
  const {
    todos,
    loading,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    refreshTodos,
  } = useTodos();
  const [refreshing, setRefreshing] = useState(false);
  const completedCount = todos.filter((todo) => todo.completed).length;

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshTodos();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <Header totalCount={todos.length} completedCount={completedCount} />
          <TodoForm onAdd={addTodo} loading={loading} />

          {loading && todos.length === 0 ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={[styles.loadingText, { color: colors.textMuted }]}>
                Завантаження справ...
              </Text>
            </View>
          ) : (
            <TodoList
              todos={todos}
              refreshing={refreshing}
              onRefresh={handleRefresh}
              onToggle={(id, completed) => toggleTodo(id, completed)}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  keyboardAvoidingView: { flex: 1 },
  content: {
    alignSelf: "center",
    flex: 1,
    maxWidth: 560,
    paddingHorizontal: 22,
    paddingTop: 16,
    width: "100%",
  },
  loadingContainer: {
    alignItems: "center",
    gap: 12,
    justifyContent: "center",
    minHeight: 180,
  },
  loadingText: { fontSize: 15 },
});
