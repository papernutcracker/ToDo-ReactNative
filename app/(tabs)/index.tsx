import { useMutation, useQuery } from "convex/react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { api } from "../../convex/_generated/api";
import { Header } from "../../components/Header";
import { TodoForm } from "../../components/TodoForm";
import { TodoList } from "../../components/TodoList";
import { useTheme } from "../../context/ThemeContext";
import type { Todo } from "../../types";
import type { Id } from "../../convex/_generated/dataModel";

export default function TasksScreen() {
  const { colors } = useTheme();
  const convexTodos = useQuery(api.todos.getTodos);
  const createTodo = useMutation(api.todos.createTodo);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);
  const updateTodo = useMutation(api.todos.updateTodo);

  const todos: Todo[] =
    convexTodos?.map((todo) => ({
      id: todo._id,
      text: todo.text,
      completed: todo.isCompleted,
      createdAt: todo.createdAt,
    })) ?? [];

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <Header totalCount={todos.length} completedCount={completedCount} />
          <TodoForm
            onAdd={async (text) => {
              await createTodo({ text });
              return true;
            }}
            loading={convexTodos === undefined}
          />

          {convexTodos === undefined ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={[styles.loadingText, { color: colors.textMuted }]}>
                Синхронізація з Convex...
              </Text>
            </View>
          ) : (
            <TodoList
              todos={todos}
              onToggle={async (id) => {
                await toggleTodo({ id: id as Id<"todos"> });
              }}
              onDelete={async (id) => {
                await deleteTodo({ id: id as Id<"todos"> });
              }}
              onEdit={async (id, text) => {
                await updateTodo({ id: id as Id<"todos">, text });
              }}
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
