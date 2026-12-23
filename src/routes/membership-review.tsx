import { createFileRoute } from "@tanstack/react-router";
import MembershipReview from "@/pages/MembershipReview";

export const Route = createFileRoute("/membership-review")({ component: MembershipReview });
