import { createFileRoute } from "@tanstack/react-router";
import { Navigate } from "@/lib/router-compat";

export const Route = createFileRoute("/upgrade")({
  component: () => <Navigate to="/apply" replace />,
});
