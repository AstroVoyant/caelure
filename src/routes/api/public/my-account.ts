import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiDelete, apiError, apiHandlers } from "@/lib/api-route";

const BUCKETS = ["avatars", "backgrounds", "music", "products"] as const;

export const Route = createFileRoute("/api/public/my-account")({
  server: {
    handlers: apiHandlers(
      apiDelete({
        name: "deleteMyAccount",
        summary:
          "Permanently delete the signed-in member's account, page and personal records. Shop order history is kept without the member.",
        output: z.object({ deleted: z.boolean() }),
        handler: async ({ userId }) => {
          // Removing an account needs the privileged client; userId comes from the verified sign-in above.
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

          const { error: prepareError } = await supabaseAdmin.rpc("prepare_account_deletion", { _user_id: userId });
          if (prepareError) {
            if (prepareError.message.includes("STAFF_ACCOUNT")) {
              throw apiError(409, "Staff accounts cannot be deleted in the app.");
            }
            console.error("Account deletion could not prepare", prepareError.message);
            throw apiError(500, "The account could not be deleted.");
          }

          // The member's uploaded files; a file left behind never blocks the deletion.
          for (const bucket of BUCKETS) {
            try {
              const { data: files } = await supabaseAdmin.storage.from(bucket).list(userId, { limit: 1000 });
              const paths = (files ?? []).map((file) => `${userId}/${file.name}`);
              if (paths.length > 0) await supabaseAdmin.storage.from(bucket).remove(paths);
            } catch (error) {
              console.error("Account deletion left files in", bucket, error instanceof Error ? error.message : "");
            }
          }

          const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(userId);
          if (deleteError) {
            console.error("Account deletion could not remove the sign-in", deleteError.message);
            throw apiError(500, "The account could not be deleted.");
          }
          return { deleted: true };
        },
      }),
    ),
  },
});
