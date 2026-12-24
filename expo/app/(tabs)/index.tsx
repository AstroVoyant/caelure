import { Image } from "expo-image";
import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { RefreshControl, ScrollView, Share, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { getMyMemberSummary, type GetMyMemberSummaryOutput } from "@/lib/api.gen";
import { readable } from "@/lib/layout";
import { openAppLink, openUrl } from "@/lib/open-link";
import { useTabScreenPadding } from "@/lib/tab-screen";
import { useThemeColors } from "@/lib/theme";

type Summary = GetMyMemberSummaryOutput;

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.slice(0, 2).map((part) => part[0] ?? "");
  return letters.join("").toUpperCase() || "C";
}

function tierLabel(tier: string): string {
  return tier ? tier.charAt(0).toUpperCase() + tier.slice(1) : "Member";
}

function Skeleton() {
  return (
    <View accessibilityLabel="Loading your page" className="items-center pt-pause">
      <View className="h-[96px] w-[96px] rounded-full bg-muted" />
      <View className="mt-inset h-[28px] w-[200px] rounded-control bg-muted" />
      <View className="mt-stack h-[18px] w-[120px] rounded-control bg-muted" />
      <View className="mt-group h-[48px] w-full rounded-control bg-muted" />
      <View className="mt-group w-full gap-item">
        {[0, 1, 2, 3].map((row) => (
          <View key={row} className="h-[44px] w-full rounded-control bg-muted" />
        ))}
      </View>
    </View>
  );
}

function Row({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View className={last ? "min-h-[48px] flex-row items-center" : "min-h-[48px] flex-row items-center border-b-hairline border-border"}>
      <Text className="flex-1 text-[17px] text-foreground">{label}</Text>
      <Text className="text-[17px] text-muted-foreground" style={{ fontVariant: ["tabular-nums"] }}>
        {value}
      </Text>
    </View>
  );
}

export default function MyPageScreen() {
  const colors = useThemeColors();
  const padding = useTabScreenPadding();
  const toast = useToast();
  const [summary, setSummary] = useState<Summary | null>(null);
  const [failed, setFailed] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const loaded = useRef(false);

  const load = useCallback(async () => {
    try {
      const next = await getMyMemberSummary();
      loaded.current = true;
      setSummary(next);
      setFailed(false);
    } catch {
      // Keep what is on screen; only an empty screen turns into the failure state.
      if (!loaded.current) setFailed(true);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const retry = useCallback(() => {
    setFailed(false);
    void load();
  }, [load]);

  const profile = summary?.profile ?? null;
  const profileUrl = profile?.profileUrl ?? null;

  const openPage = async () => {
    if (!profileUrl) return;
    if (!(await openUrl(profileUrl))) toast.show({ message: "Your page could not be opened" });
  };

  const sharePage = async () => {
    if (!profileUrl) return;
    try {
      await Share.share({ message: profileUrl, url: profileUrl });
    } catch {
      toast.show({ message: "Sharing is not available here" });
    }
  };

  const manage = async () => {
    if (!(await openAppLink("manageUrl"))) toast.show({ message: "The page settings could not be opened" });
  };

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { paddingTop: padding.paddingTop, paddingBottom: padding.paddingBottom + 32 }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}
    >
      <View className="px-margin">
        {failed ? (
          <View className="items-center pt-hero">
            <Text className="text-center text-[22px] font-semibold text-foreground">Your page did not load</Text>
            <Text className="mt-stack text-center text-[15px] text-muted-foreground">
              Check your connection and try again.
            </Text>
            <Button className="mt-group self-stretch" onPress={retry}>
              Try again
            </Button>
          </View>
        ) : !summary ? (
          <Skeleton />
        ) : !profile ? (
          <View className="items-center pt-hero">
            <Text className="text-center text-[22px] font-semibold text-foreground">Your page is not set up yet</Text>
            <Text className="mt-stack text-center text-[15px] text-muted-foreground">
              Choose your name and address on the Caelure website, then return here.
            </Text>
            <Button className="mt-group self-stretch" onPress={manage}>
              Set up my page
            </Button>
          </View>
        ) : (
          <>
            <View className="items-center pt-pause">
              {profile.avatarUrl ? (
                <Image
                  source={{ uri: profile.avatarUrl }}
                  accessibilityLabel={`${profile.displayName}'s portrait`}
                  contentFit="cover"
                  style={{
                    width: 96,
                    height: 96,
                    borderRadius: 48,
                    borderWidth: 1,
                    borderColor: colors.border,
                    backgroundColor: colors.muted,
                  }}
                />
              ) : (
                <View className="h-[96px] w-[96px] items-center justify-center rounded-full bg-muted">
                  <Text className="text-[34px] font-medium text-primary" style={{ lineHeight: 42 }}>
                    {initials(profile.displayName)}
                  </Text>
                </View>
              )}
              <Text
                accessibilityRole="header"
                className="mt-inset text-center text-[34px] font-semibold text-foreground"
                style={{ lineHeight: 41, letterSpacing: -0.4 }}
              >
                {profile.displayName}
              </Text>
              {profile.username ? (
                <Text className="mt-inline text-center text-[17px] text-muted-foreground">@{profile.username}</Text>
              ) : null}
              {profile.isSuspended ? (
                <Text className="mt-item text-center text-[15px] text-destructive">Your page is currently suspended.</Text>
              ) : null}
            </View>

            {profileUrl ? (
              <View className="mt-group gap-item">
                <Button onPress={openPage}>Open my page</Button>
                <Button variant="tinted" onPress={sharePage}>
                  Share my page
                </Button>
              </View>
            ) : (
              <View className="mt-group">
                <Button onPress={manage}>Choose my page address</Button>
              </View>
            )}

            <View className="mt-group">
              <Row label="Membership" value={tierLabel(profile.tier)} />
              <Row label="Page views" value={summary.stats.profileViews.toLocaleString()} />
              <Row label="Active links" value={summary.stats.activeLinks.toLocaleString()} />
              <Row label="Shop orders" value={summary.stats.orders.toLocaleString()} />
              <Row label="Battle wins" value={summary.stats.battleWins.toLocaleString()} last />
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
}
