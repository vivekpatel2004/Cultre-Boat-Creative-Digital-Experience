import type { ThemeMode } from "./theme.types";

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === "light" ? "dark" : "light";
}

export function isThemeMode(value: string | undefined): value is ThemeMode {
  return value === "light" || value === "dark";
}
