import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#eeeae3",
    foreground: "#272420",
    card: "#f4f1ec",
    cardForeground: "#272420",
    primary: "#6e4f2e",
    primaryForeground: "#faf8f4",
    secondary: "#e4e0d7",
    secondaryForeground: "#322e29",
    muted: "#e4dfd8",
    mutedForeground: "#6b6259",
    destructive: "#ab4236",
    destructiveForeground: "#faf8f4",
    border: "#d3cdc5",
    input: "#e2ddd5",
  },
  dark: {
    background: "#1b1a18",
    foreground: "#eeeae2",
    card: "#23211f",
    cardForeground: "#eeeae2",
    primary: "#bfa57d",
    primaryForeground: "#1c1a17",
    secondary: "#2b2926",
    secondaryForeground: "#eeeae2",
    muted: "#2b2926",
    mutedForeground: "#b1aba0",
    destructive: "#cc675c",
    destructiveForeground: "#1c1a17",
    border: "#3d3934",
    input: "#312e2b",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
