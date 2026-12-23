import { createFileRoute } from "@tanstack/react-router";
import ArtistDashboard from "@/pages/ArtistDashboard";

export const Route = createFileRoute("/artist-dashboard")({ component: ArtistDashboard });
