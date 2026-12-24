import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiGet, apiHandlers } from "@/lib/api-route";
import { siteUrl } from "@/lib/site-url.server";

const AppLinks = z.object({
  privacyPolicyUrl: z.string(),
  termsUrl: z.string(),
  applyUrl: z.string(),
  resetPasswordUrl: z.string(),
  manageUrl: z.string(),
});

export const Route = createFileRoute("/api/public/app-links")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getAppLinks",
        summary: "Web addresses the phone opens in a browser: policies, the membership application and page settings.",
        public: true,
        output: AppLinks,
        handler: async ({ request }) => {
          const base = siteUrl(request);
          return {
            privacyPolicyUrl: `${base}/privacy-policy`,
            termsUrl: `${base}/terms-of-service`,
            applyUrl: `${base}/apply`,
            resetPasswordUrl: `${base}/reset-password`,
            manageUrl: `${base}/customize`,
          };
        },
      }),
    ),
  },
});
