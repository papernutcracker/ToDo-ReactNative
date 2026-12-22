import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { StyleSheet, Text, View } from "react-native";
import { ThemeProvider, useTheme } from "../context/ThemeContext";

const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL;
const convex = convexUrl
  ? new ConvexReactClient(convexUrl, { unsavedChangesWarning: false })
  : null;

function AppContent() {
  const { isDarkMode } = useTheme();

  return (
    <>
      <StatusBar style={isDarkMode ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}

export default function RootLayout() {
  if (!convex) {
    return (
      <SafeAreaProvider>
        <View style={styles.setupContainer}>
          <Text style={styles.setupTitle}>Потрібно налаштувати Convex</Text>
          <Text style={styles.setupText}>
            У терміналі виконайте npx convex dev, авторизуйтеся та створіть проєкт
            rn-todo-list. Після цього перезапустіть Expo.
          </Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <ConvexProvider client={convex}>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </ConvexProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  setupContainer: {
    alignItems: "center",
    backgroundColor: "#171b18",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  setupTitle: {
    color: "#edf3ef",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
    textAlign: "center",
  },
  setupText: {
    color: "#a8b2aa",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
  },
});
