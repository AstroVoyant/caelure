import type { AndroidSymbol, SFSymbol } from "expo-symbols";

export type AppTab = {
  name: string;
  title: string;
  sf: { default: SFSymbol; selected: SFSymbol };
  md: AndroidSymbol;
  web: AndroidSymbol;
};

// The one list both tab layouts map over.
export const tabs: AppTab[] = [
  { name: "index", title: "My page", sf: { default: "person", selected: "person.fill" }, md: "person", web: "person" },
  {
    name: "account",
    title: "Account",
    sf: { default: "gearshape", selected: "gearshape.fill" },
    md: "settings",
    web: "settings",
  },
];

// Selected-tab pill on Android: the accent mixed into the ground.
export const accentTint = { light: "#ddd3c4", dark: "#3a3329" } as const;
