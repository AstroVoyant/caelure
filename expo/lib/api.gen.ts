// lovable-skill: expo-backend-api@14. Generated from src/routes/api/public/ by `bun run gen:api`; do not edit.
import { api, setTokenProvider } from "./lovable-api";
import { getAccessToken } from "./api-auth";

export { ApiError } from "./lovable-api";

setTokenProvider(getAccessToken);

export interface DeleteMyAccountOutput {
  deleted: boolean;
}
/** Permanently delete the signed-in member's account, page and personal records. Shop order history is kept without the member. */
export function deleteMyAccount(): Promise<DeleteMyAccountOutput> {
  return api.delete<DeleteMyAccountOutput>(`/api/public/my-account`);
}

export interface GetAppLinksOutput {
  privacyPolicyUrl: string;
  termsUrl: string;
  applyUrl: string;
  resetPasswordUrl: string;
  manageUrl: string;
}
/** Web addresses the phone opens in a browser: policies, the membership application and page settings. */
export function getAppLinks(): Promise<GetAppLinksOutput> {
  return api.get<GetAppLinksOutput>(`/api/public/app-links`);
}

export interface GetMyMemberSummaryOutput {
  profile: {
    id: string;
    displayName: string;
    username: string | null;
    avatarUrl: string | null;
    bio: string | null;
    tier: string;
    isSuspended: boolean;
    profileUrl: string | null;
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
