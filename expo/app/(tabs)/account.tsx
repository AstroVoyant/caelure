import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { readable } from "@/lib/layout";
import { openAppLink } from "@/lib/open-link";
import { signOut, useSession } from "@/lib/supabase-auth";
import { symbolProps } from "@/lib/symbols";
import { useTabScreenPadding } from "@/lib/tab-screen";
import { useThemeColors } from "@/lib/theme";

type LinkKey = "manageUrl" | "privacyPolicyUrl" | "termsUrl";

const links: { key: LinkKey; label: string }[] = [
  { key: "manageUrl", label: "Edit my page on the web" },
  { key: "privacyPolicyUrl", label: "Privacy policy" },
  { key: "termsUrl", label: "Terms of service" },
];

export default function AccountScreen() {
  const colors = useThemeColors();
  const padding = useTabScreenPadding();
  const toast = useToast();
  const { session } = useSession();
  const [leaving, setLeaving] = useState(false);

  const open = async (key: LinkKey) => {
    if (!(await openAppLink(key))) toast.show({ message: "That page could not be opened" });
  };

  const leave = async () => {
    setLeaving(true);
    try {
      await signOut();
    } finally {
      setLeaving(false);
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { paddingTop: padding.paddingTop, paddingBottom: padding.paddingBottom + 32 }]}
    >
      <View className="px-margin pt-group">
        <Text accessibilityRole="header" className="text-[34px] font-semibold text-foreground" style={{ lineHeight: 41, letterSpacing: -0.4 }}>
          Account
        </Text>
        {session?.user.email ? (
          <Text className="mt-inline text-[15px] text-muted-foreground">Signed in as {session.user.email}</Text>
        ) : null}

        <View className="mt-group">
          {links.map((link, index) => (
            <Pressable
              key={link.key}
              accessibilityRole="link"
              onPress={() => open(link.key)}
              className={
                index === links.length - 1
                  ? "min-h-[52px] flex-row items-center active:opacity-60"
                  : "min-h-[52px] flex-row items-center border-b-hairline border-border active:opacity-60"
              }
            >
              <Text className="flex-1 text-[17px] text-foreground">{link.label}</Text>
              <SymbolView {...symbolProps("chevron.right")} size={16} tintColor={colors.mutedForeground} />
            </Pressable>
          ))}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: leaving }}
          disabled={leaving}
          onPress={leave}
          className="mt-group min-h-[48px] items-center justify-center rounded-control bg-secondary active:opacity-70"
        >
          <Text className="text-[17px] font-semibold text-secondary-foreground">{leaving ? "Signing out…" : "Sign out"}</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
