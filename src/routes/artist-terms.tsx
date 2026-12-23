import { createFileRoute } from "@tanstack/react-router";
import ArtistTerms from "@/pages/ArtistTerms";

export const Route = createFileRoute("/artist-terms")({ component: ArtistTerms });
