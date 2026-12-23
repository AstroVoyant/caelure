import { useEffect, type ReactNode } from "react";
import {
  createRootRouteWithContext,
  HeadContent,
  lazyRouteComponent,
  Outlet,
  Scripts,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import appCss from "../styles.css?url";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { AuthProvider } from "@/contexts/AuthContext";
import CommandPalette from "@/components/CommandPalette";
import MobileTabBar from "@/components/MobileTabBar";
import InstallPrompt from "@/components/InstallPrompt";
import { CursorHalo, RouteVeil } from "@/components/maison/MaisonMotion";
import "@/components/maison/maison-motion.css";
import NotFound from "@/pages/NotFound";
import { reportLovableError } from "@/lib/lovable-error-reporting";

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    // Unregister service workers in preview/iframe contexts.
    const isInIframe = (() => {
      try {
        return window.self !== window.top;
      } catch {
        return true;
      }
    })();
    const isPreviewHost =
      window.location.hostname.includes("id-preview--") ||
      window.location.hostname.includes("lovableproject.com");

    if (isPreviewHost || isInIframe) {
      navigator.serviceWorker?.getRegistrations().then((registrations) => {
        registrations.forEach((registration) => void registration.unregister());
      });
    }

    // ResizeObserver loop warnings are benign after-frame notifications.
    const swallowResizeObserverNoise = (event: ErrorEvent) => {
      if (
        event.message === "ResizeObserver loop completed with undelivered notifications." ||
        event.message === "ResizeObserver loop limit exceeded"
      ) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };
    window.addEventListener("error", swallowResizeObserverNoise);
    return () => window.removeEventListener("error", swallowResizeObserverNoise);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AuthProvider>
          <CommandPalette />
          <RouteVeil />
          <CursorHalo />
          <Outlet />
          <MobileTabBar />
          <InstallPrompt />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function RootErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  const retry = () => {
    void router.invalidate();
    reset();
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-5 px-6 text-center text-foreground">
      <h1 className="font-display text-4xl">This page didn’t load</h1>
      <p className="text-muted-foreground">Please try again, or return to the home page.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          className="rounded-full bg-primary px-6 py-3 text-primary-foreground"
          onClick={retry}
          type="button"
        >
          Try again
        </button>
        <a className="rounded-full border border-border px-6 py-3" href="/">
          Go home
        </a>
      </div>
    </main>
  );
}

const RootError = lazyRouteComponent(() => Promise.resolve({ default: RootErrorComponent }));

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Élanor Caelure",
  url: "https://caelure.netlify.app/",
  description: "Members-only curated link-in-bio House by Élanor.",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Élanor",
  url: "https://elanorcealure.lovable.app/",
  logo: "https://elanorcealure.lovable.app/favicon.png",
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "UTF-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0, viewport-fit=cover" },
      { title: "Élanor Caelure by Élanor — A Members-Only House" },
      {
        name: "description",
        content: "Caelure by Élanor — a curated, members-only House of luxury pages. Composed, not configured.",
      },
      { name: "theme-color", content: "#0b0b0c" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "Élanor Caelure" },
      { name: "author", content: "Élanor" },
      { name: "google-site-verification", content: "c2VBVfKV0sc5pLnpVkw4MzVDSEmjFOfOVpROKAnI_yg" },
      { name: "google-site-verification", content: "kFmD5riZ1IZ1QW6hCHVH7WfbrqAT-5l148VHpR7w38s" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://caelure.netlify.app/" },
      { property: "og:title", content: "Élanor Caelure by Élanor — A Members-Only House" },
      {
        property: "og:description",
        content: "Caelure by Élanor — a curated, members-only House of luxury pages. Composed, not configured.",
      },
      {
        property: "og:image",
        content: "https://storage.googleapis.com/gpt-engineer-file-uploads/J3vxWnSR8hYVwbBQvT1LsPEiPVl1/social-images/social-1779634980701-ChatGPT_Image_May_23,_2026,_04_02_58_PM.webp",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Élanor Caelure by Élanor — A Members-Only House" },
      {
        name: "twitter:description",
        content: "Caelure by Élanor — a curated, members-only House of luxury pages. Composed, not configured.",
      },
      {
        name: "twitter:image",
        content: "https://storage.googleapis.com/gpt-engineer-file-uploads/J3vxWnSR8hYVwbBQvT1LsPEiPVl1/social-images/social-1779634980701-ChatGPT_Image_May_23,_2026,_04_02_58_PM.webp",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@300;400;500&display=swap",
      },
    ],
    scripts: [
      {
        children: `(function () { try { if (location.hostname === "voidlinks.lovable.app") { location.replace("https://voidlinks.netlify.app" + location.pathname + location.search + location.hash); } } catch (e) {} })();`,
      },
      { type: "application/ld+json", children: JSON.stringify(websiteSchema) },
      { type: "application/ld+json", children: JSON.stringify(organizationSchema) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootError,
});
