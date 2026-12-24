import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarClearance } from "@/components/floating-tab-bar";

/** Edge padding for a tab screen's scroll content: iOS tabs inset it themselves, Android and Quick view do not. */
export function useTabScreenPadding(): { paddingTop: number; paddingBottom: number } {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  if (Platform.OS === "ios") return { paddingTop: 0, paddingBottom: 0 };
  return { paddingTop: insets.top, paddingBottom: Platform.OS === "web" ? clearance : 0 };
}
