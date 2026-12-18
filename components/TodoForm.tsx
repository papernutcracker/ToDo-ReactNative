import { useState } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface TodoFormProps {
  onAdd: (text: string) => Promise<boolean>;
  loading: boolean;
}

export function TodoForm({ onAdd, loading }: TodoFormProps) {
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
    <View style={styles.container}>
      <TextInput
        accessibilityLabel="Нове завдання"
        style={styles.input}
        placeholder="Додай нову справу..."
        placeholderTextColor="#9aa39b"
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
        style={[styles.button, (!trimmedText || disabled) && styles.buttonDisabled]}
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
    backgroundColor: "#ffffff",
    borderColor: "#e9e9e2",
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
