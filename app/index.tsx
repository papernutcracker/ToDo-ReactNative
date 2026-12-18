import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { TodoForm } from "../components/TodoForm";
import { TodoList } from "../components/TodoList";
import {
  addTodo,
  deleteTodo,
  getTodos,
  toggleTodo,
  updateTodoText,
} from "../services/api";
import type { Todo } from "../types";

export default function Index() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      setTodos(await getTodos());
    } catch (err) {
      setError(
        "Не вдалося з'єднатися з сервером. Переконайтеся, що json-server запущено (порт 3000).",
      );
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void fetchTodos();
  }, []);

  const handleAdd = async (text: string): Promise<boolean> => {
    try {
      const newTodo = await addTodo(text);
      setTodos((previous) => [...previous, newTodo]);
      return true;
    } catch (err) {
      Alert.alert("Помилка", "Не вдалося створити завдання.");
      console.error(err);
      return false;
    }
  };

  const handleToggle = async (id: string, completed: boolean) => {
    const previousTodo = todos.find((todo) => todo.id === id);
    if (!previousTodo) {
      return;
    }

    setTodos((previous) =>
      previous.map((todo) => (todo.id === id ? { ...todo, completed } : todo)),
    );
    try {
      await toggleTodo(id, completed);
    } catch (err) {
      setTodos((previous) =>
        previous.map((todo) =>
          todo.id === id
            ? { ...todo, completed: previousTodo.completed }
            : todo,
        ),
      );
      Alert.alert("Помилка", "Не вдалося оновити статус завдання.");
      console.error(err);
    }
  };

  const handleEdit = async (id: string, text: string) => {
    setTodos((previous) =>
      previous.map((todo) => (todo.id === id ? { ...todo, text } : todo)),
    );
    try {
      await updateTodoText(id, text);
    } catch (err) {
      await fetchTodos();
      Alert.alert("Помилка", "Не вдалося оновити текст завдання.");
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    const previousTodos = todos;
    setTodos((previous) => previous.filter((todo) => todo.id !== id));
    try {
      await deleteTodo(id);
    } catch (err) {
      setTodos(previousTodos);
      Alert.alert("Помилка", "Не вдалося видалити завдання.");
      console.error(err);
    }
  };

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <Header totalCount={todos.length} completedCount={completedCount} />

          {error && (
            <View style={styles.errorBanner}>
              <View style={styles.errorContent}>
                <Text style={styles.errorTitle}>Не вдалося завантажити</Text>
                <Text style={styles.errorDescription}>{error}</Text>
              </View>
              <TouchableOpacity
                accessibilityRole="button"
                style={styles.retryButton}
                onPress={() => void fetchTodos()}
              >
                <Text style={styles.retryButtonText}>Повторити</Text>
              </TouchableOpacity>
            </View>
          )}

          <TodoForm onAdd={handleAdd} loading={loading} />

          {loading && todos.length === 0 ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#578568" />
              <Text style={styles.loadingText}>Завантаження справ...</Text>
            </View>
          ) : (
            <TodoList
              todos={todos}
              refreshing={refreshing}
              onRefresh={() => fetchTodos(true)}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#f5f5ef",
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  content: {
    alignSelf: "center",
    flex: 1,
    maxWidth: 560,
    paddingHorizontal: 22,
    paddingTop: 16,
    width: "100%",
  },
  errorBanner: {
    alignItems: "flex-start",
    backgroundColor: "#fff1ee",
    borderColor: "#f0d7d1",
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
    padding: 14,
  },
  errorContent: {
    flex: 1,
    gap: 4,
  },
  errorTitle: {
    color: "#874b42",
    fontSize: 14,
    fontWeight: "700",
  },
  errorDescription: {
    color: "#875f58",
    fontSize: 13,
  },
  retryButton: {
    backgroundColor: "#8e574e",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  retryButtonText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    minHeight: 180,
  },
  loadingText: {
    color: "#78837b",
    fontSize: 15,
  },
});
