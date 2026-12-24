import { NativeTabs } from "expo-router/native-tabs";

import { usePlatformTabsOptions } from "@/components/native/tabsOptions";
import { accentTint, tabs } from "@/lib/tabs";
import { useAppColorScheme, useThemeColors } from "@/lib/theme";

export default function TabsLayout() {
  const colors = useThemeColors();
  const scheme = useAppColorScheme();
  const platformOptions = usePlatformTabsOptions();

  return (
    <NativeTabs
      {...platformOptions}
      tintColor={colors.primary}
      indicatorColor={accentTint[scheme]}
      labelVisibilityMode="labeled"
    >
      {tabs.map((tab) => (
        <NativeTabs.Trigger key={tab.name} name={tab.name}>
          <NativeTabs.Trigger.Icon sf={tab.sf} md={tab.md} />
          <NativeTabs.Trigger.Label>{tab.title}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
