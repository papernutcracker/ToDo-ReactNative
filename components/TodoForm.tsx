import { useState } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";

interface TodoFormProps {
  onAdd: (text: string) => Promise<unknown>;
  loading?: boolean;
}

export function TodoForm({ onAdd, loading }: TodoFormProps) {
  const { colors } = useTheme();
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const trimmedText = text.trim();
  const disabled = loading || isSubmitting;

  const handleSubmit = async () => {
    if (!trimmedText || disabled) {
      return;
    }

    setIsSubmitting(true);
    try {
      const added = await onAdd(trimmedText);
      if (added) {
        setText("");
      }
    } finally {
      setIsSubmitting(false);
      Keyboard.dismiss();
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <TextInput
        accessibilityLabel="Нове завдання"
        style={[styles.input, { color: colors.text }]}
        placeholder="Додай нову справу..."
        placeholderTextColor={colors.textMuted}
        value={text}
        onChangeText={setText}
        onSubmitEditing={() => void handleSubmit()}
        returnKeyType="done"
        maxLength={120}
        editable={!disabled}
      />
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel="Додати завдання"
        style={[
          styles.button,
          { backgroundColor: colors.primary },
          (!trimmedText || disabled) && {
            backgroundColor: colors.textMuted,
            opacity: 0.65,
          },
        ]}
        onPress={() => void handleSubmit()}
        disabled={!trimmedText || disabled}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          {isSubmitting ? "…" : "+"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    borderRadius: 13,
    borderWidth: 1,
    flexDirection: "row",
    gap: 8,
    marginBottom: 24,
    padding: 7,
  },
  input: {
    backgroundColor: "transparent",
    color: "#29352d",
    flex: 1,
    fontSize: 15,
    minHeight: 46,
    paddingHorizontal: 12,
  },
  button: {
    alignItems: "center",
    backgroundColor: "#315c46",
    borderRadius: 12,
    justifyContent: "center",
    minHeight: 44,
    width: 46,
  },
  buttonDisabled: {
    backgroundColor: "#9dad9f",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 27,
    fontWeight: "400",
    lineHeight: 30,
  },
});
