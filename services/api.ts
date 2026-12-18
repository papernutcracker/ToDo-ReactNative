import Constants from "expo-constants";
import { Platform } from "react-native";
import type { Todo } from "../types";

const getBaseUrl = (): string => {
  if (Platform.OS === "web") {
    return "http://localhost:3000";
  }

  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    const uri = hostUri.includes("://") ? hostUri : `http://${hostUri}`;
    const host = new URL(uri).hostname;
    return `http://${host}:3000`;
  }

  return Platform.OS === "android"
    ? "http://10.0.2.2:3000"
    : "http://localhost:3000";
};

const API_URL = `${getBaseUrl()}/todos`;
const REQUEST_TIMEOUT_MS = 10000;

const fetchWithTimeout = async (
  url: string,
  options?: RequestInit,
): Promise<Response> => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
};

export const getTodos = async (): Promise<Todo[]> => {
  const response = await fetchWithTimeout(API_URL);
  if (!response.ok) {
    throw new Error(`Помилка завантаження завдань: ${response.statusText}`);
  }
  return response.json();
};

export const addTodo = async (text: string): Promise<Todo> => {
  const response = await fetchWithTimeout(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      completed: false,
      createdAt: Date.now(),
    }),
  });

  if (!response.ok) {
    throw new Error(`Помилка створення завдання: ${response.statusText}`);
  }
  return response.json();
};

export const toggleTodo = async (
  id: string,
  completed: boolean,
): Promise<Todo> => {
  const response = await fetchWithTimeout(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });

  if (!response.ok) {
    throw new Error(`Помилка оновлення статусу: ${response.statusText}`);
  }
  return response.json();
};

export const updateTodoText = async (
  id: string,
  text: string,
): Promise<Todo> => {
  const response = await fetchWithTimeout(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    throw new Error(`Помилка оновлення тексту: ${response.statusText}`);
  }
  return response.json();
};

export const deleteTodo = async (id: string): Promise<void> => {
  const response = await fetchWithTimeout(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Помилка видалення завдання: ${response.statusText}`);
  }
};
