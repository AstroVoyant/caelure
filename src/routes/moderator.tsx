import { createFileRoute } from "@tanstack/react-router";
import ModeratorDashboard from "@/pages/ModeratorDashboard";

export const Route = createFileRoute("/moderator")({ component: ModeratorDashboard });
