import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type ThemeMode = "light" | "dark";

export interface ThemeColors {
  bg: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  success: string;
  danger: string;
  statusBarStyle: "light" | "dark";
}

export const lightColors: ThemeColors = {
  bg: "#f5f5ef",
  surface: "#ffffff",
  text: "#29352d",
  textMuted: "#78837b",
  border: "#e4e8df",
  primary: "#315c46",
  success: "#578568",
  danger: "#a16d68",
  statusBarStyle: "dark",
};

export const darkColors: ThemeColors = {
  bg: "#171b18",
  surface: "#232925",
  text: "#edf3ef",
  textMuted: "#a8b2aa",
  border: "#39433d",
  primary: "#79b695",
  success: "#86b895",
  danger: "#e09a94",
  statusBarStyle: "light",
};

interface ThemeContextType {
  mode: ThemeMode;
  isDarkMode: boolean;
  colors: ThemeColors;
  toggleTheme: () => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
const THEME_KEY = "@todo_theme_mode";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>("light");

  useEffect(() => {
    void AsyncStorage.getItem(THEME_KEY).then((savedMode) => {
      if (savedMode === "light" || savedMode === "dark") {
        setMode(savedMode);
      }
    });
  }, []);

  const toggleTheme = async () => {
    const nextMode: ThemeMode = mode === "light" ? "dark" : "light";
    setMode(nextMode);
    await AsyncStorage.setItem(THEME_KEY, nextMode);
  };

  return (
    <ThemeContext.Provider
      value={{
        mode,
        isDarkMode: mode === "dark",
        colors: mode === "dark" ? darkColors : lightColors,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return context;
}
