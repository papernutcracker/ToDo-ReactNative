import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Todo } from "../types";

interface TodoContextType {
  todos: Todo[];
  loading: boolean;
  addTodo: (text: string) => Promise<boolean>;
  toggleTodo: (id: string, completed: boolean) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  editTodo: (id: string, text: string) => Promise<void>;
  clearCompleted: () => Promise<void>;
  clearAll: () => Promise<void>;
  refreshTodos: () => Promise<void>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);
const TODOS_KEY = "@todo_items";

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    void AsyncStorage.getItem(TODOS_KEY)
      .then((savedTodos) => {
        if (savedTodos) {
          setTodos(JSON.parse(savedTodos) as Todo[]);
        }
      })
      .finally(() => {
        setHydrated(true);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (hydrated) {
      void AsyncStorage.setItem(TODOS_KEY, JSON.stringify(todos));
    }
  }, [todos, hydrated]);

  const refreshTodos = async () => {
    setLoading(true);
    const savedTodos = await AsyncStorage.getItem(TODOS_KEY);
    setTodos(savedTodos ? (JSON.parse(savedTodos) as Todo[]) : []);
    setLoading(false);
  };

  const addTodo = async (text: string) => {
    const newTodo: Todo = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((previous) => [...previous, newTodo]);
    return true;
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    setTodos((previous) =>
      previous.map((todo) => (todo.id === id ? { ...todo, completed } : todo)),
    );
  };

  const deleteTodo = async (id: string) => {
    setTodos((previous) => previous.filter((todo) => todo.id !== id));
  };

  const editTodo = async (id: string, text: string) => {
    setTodos((previous) =>
      previous.map((todo) => (todo.id === id ? { ...todo, text } : todo)),
    );
  };

  const clearCompleted = async () => {
    setTodos((previous) => previous.filter((todo) => !todo.completed));
  };

  const clearAll = async () => {
    setTodos([]);
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        addTodo,
        toggleTodo,
        deleteTodo,
        editTodo,
        clearCompleted,
        clearAll,
        refreshTodos,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos(): TodoContextType {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used inside TodoProvider");
  }
  return context;
}
