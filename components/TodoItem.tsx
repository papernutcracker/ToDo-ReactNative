import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import type { Todo } from "../types";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onEdit: (id: string, text: string) => Promise<void>;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [isUpdating, setIsUpdating] = useState(false);

  const cancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleSave = async () => {
    const trimmed = editText.trim();
    if (!trimmed) {
      cancelEdit();
      return;
    }

    if (trimmed === todo.text) {
      setIsEditing(false);
      return;
    }

    setIsUpdating(true);
    try {
      await onEdit(todo.id, trimmed);
      setIsEditing(false);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <View style={[styles.item, todo.completed && styles.completedItem]}>
      <TouchableOpacity
        accessibilityRole="checkbox"
        accessibilityState={{ checked: todo.completed }}
        accessibilityLabel={`Позначити завдання: ${todo.text}`}
        style={[styles.checkbox, todo.completed && styles.checkboxChecked]}
        onPress={() => void onToggle(todo.id, !todo.completed)}
        disabled={isUpdating}
      >
        {todo.completed && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      {isEditing ? (
        <TextInput
          accessibilityLabel="Редагувати завдання"
          style={styles.editInput}
          value={editText}
          onChangeText={setEditText}
          onSubmitEditing={() => void handleSave()}
          onBlur={() => void handleSave()}
          onKeyPress={({ nativeEvent }) => {
            if (nativeEvent.key === "Escape") {
              cancelEdit();
            }
          }}
          returnKeyType="done"
          maxLength={120}
          autoFocus
          editable={!isUpdating}
        />
      ) : (
        <Text
          style={[styles.text, todo.completed && styles.completedText]}
          onPress={() => {
            setEditText(todo.text);
            setIsEditing(true);
          }}
        >
          {todo.text}
        </Text>
      )}

      <View style={styles.actions}>
        {!isEditing && (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={`Редагувати: ${todo.text}`}
            style={styles.actionButton}
            onPress={() => {
              setEditText(todo.text);
              setIsEditing(true);
            }}
            disabled={isUpdating}
          >
            <Text style={styles.editIcon}>✎</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={`Видалити: ${todo.text}`}
          style={styles.actionButton}
          onPress={() => void onDelete(todo.id)}
          disabled={isUpdating}
        >
          <Text style={styles.deleteIcon}>×</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#e9e9e2",
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: "row",
    gap: 11,
    marginBottom: 9,
    minHeight: 64,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  completedItem: {
    backgroundColor: "#f4f7f3",
    borderColor: "#e4ece4",
  },
  checkbox: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#c5cec5",
    borderRadius: 8,
    borderWidth: 1.5,
    height: 24,
    justifyContent: "center",
    width: 24,
  },
  checkboxChecked: {
    backgroundColor: "#578568",
    borderColor: "#578568",
  },
  checkmark: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
  text: {
    color: "#303a33",
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
  },
  completedText: {
    color: "#89938b",
    textDecorationLine: "line-through",
  },
  editInput: {
    backgroundColor: "#ffffff",
    borderColor: "#578568",
    borderRadius: 8,
    borderWidth: 1,
    color: "#303a33",
    flex: 1,
    fontSize: 16,
    minHeight: 38,
    paddingHorizontal: 8,
  },
  actions: {
    alignItems: "center",
    flexDirection: "row",
    gap: 4,
  },
  actionButton: {
    alignItems: "center",
    backgroundColor: "#f3f5f1",
    borderRadius: 10,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  editIcon: {
    color: "#627468",
    fontSize: 22,
    lineHeight: 24,
  },
  deleteIcon: {
    color: "#a16d68",
    fontSize: 26,
    fontWeight: "300",
    lineHeight: 28,
  },
});
