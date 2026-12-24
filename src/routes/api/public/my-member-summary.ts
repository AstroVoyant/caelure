import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiGet, apiHandlers } from "@/lib/api-route";
import { siteUrl } from "@/lib/site-url.server";

const MemberProfile = z.object({
  id: z.string(),
  displayName: z.string(),
  username: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  bio: z.string().nullable(),
  tier: z.string(),
  isSuspended: z.boolean(),
  profileUrl: z.string().nullable(),
});

const MemberSummary = z.object({
  profile: MemberProfile.nullable(),
  stats: z.object({
    profileViews: z.number(),
    activeLinks: z.number(),
    orders: z.number(),
    battleWins: z.number(),
    battleRating: z.number(),
  }),
});

export const Route = createFileRoute("/api/public/my-member-summary")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getMyMemberSummary",
        summary: "Read the signed-in member's profile and private dashboard totals.",
        output: MemberSummary,
        handler: async ({ userId, supabase, request }) => {
          const { data: profile, error: profileError } = await supabase
            .from("profiles")
            .select("id, display_name, username, avatar_url, bio, tier, is_suspended, battle_wins, battle_rating")
            .eq("user_id", userId)
            .maybeSingle();

          if (profileError) throw profileError;
          if (!profile) {
            return {
              profile: null,
              stats: { profileViews: 0, activeLinks: 0, orders: 0, battleWins: 0, battleRating: 1000 },
            };
          }

          const [viewsResult, linksResult, ordersResult] = await Promise.all([
            supabase.from("profile_views").select("id", { count: "exact", head: true }).eq("profile_id", profile.id),
            supabase
              .from("social_links")
              .select("id", { count: "exact", head: true })
              .eq("profile_id", profile.id)
              .eq("is_active", true),
            supabase.from("orders").select("id", { count: "exact", head: true }).eq("seller_profile_id", profile.id),
          ]);

          if (viewsResult.error) throw viewsResult.error;
          if (linksResult.error) throw linksResult.error;
          if (ordersResult.error) throw ordersResult.error;

          return {
            profile: {
              id: profile.id,
              displayName: profile.display_name,
              username: profile.username,
              avatarUrl: profile.avatar_url,
              bio: profile.bio,
              tier: profile.tier,
              isSuspended: profile.is_suspended === true,
              profileUrl: profile.username ? `${siteUrl(request)}/${encodeURIComponent(profile.username)}` : null,
            },
            stats: {
              profileViews: viewsResult.count ?? 0,
              activeLinks: linksResult.count ?? 0,
              orders: ordersResult.count ?? 0,
              battleWins: profile.battle_wins ?? 0,
              battleRating: profile.battle_rating ?? 1000,
            },
          };
        },
      }),
    ),
  },
});