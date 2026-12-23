import { createFileRoute } from "@tanstack/react-router";
import CustomizationGallery from "@/pages/CustomizationGallery";

export const Route = createFileRoute("/customize")({ component: CustomizationGallery });
