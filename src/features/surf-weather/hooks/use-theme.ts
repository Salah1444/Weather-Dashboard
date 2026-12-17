

import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "coastline-theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEY);

      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
      }
    } catch (error) {
      console.error("Unable to read saved theme.", error);
      setStorageError("Your saved color theme could not be read.");
    }
  }, []);

  // Apply theme to HTML
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
  }, [theme]);

  // Toggle or set a specific theme
  function toggleTheme(nextTheme?: Theme) {
    const newTheme =
      nextTheme ?? (theme === "light" ? "dark" : "light");

    setTheme(newTheme);

    try {
      localStorage.setItem(STORAGE_KEY, newTheme);
      setStorageError(null);
    } catch (error) {
      console.error("Unable to save selected theme.", error);
      setStorageError("Your color theme could not be saved.");
    }
  }

  return {
    theme,
    toggleTheme,
    storageError,
  };
}
