// lovable-skill: expo-backend-api@14. Generated from src/routes/api/public/ by `bun run gen:api`; do not edit.
import { api, setTokenProvider } from "./lovable-api";
import { getAccessToken } from "./api-auth";

export { ApiError } from "./lovable-api";

setTokenProvider(getAccessToken);

export interface GetMyMemberSummaryOutput {
  profile: {
    id: string;
    displayName: string;
    username: string | null;
    avatarUrl: string | null;
    bio: string | null;
    tier: string;
    isSuspended: boolean;
  } | null;
  stats: {
    profileViews: number;
    activeLinks: number;
    orders: number;
    battleWins: number;
    battleRating: number;
  };
}
/** Read the signed-in member's profile and private dashboard totals. */
export function getMyMemberSummary(): Promise<GetMyMemberSummaryOutput> {
  return api.get<GetMyMemberSummaryOutput>(`/api/public/my-member-summary`);
}
