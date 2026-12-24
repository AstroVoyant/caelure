import * as WebBrowser from "expo-web-browser";

import { getAppLinks, type GetAppLinksOutput } from "@/lib/api.gen";

let cached: Promise<GetAppLinksOutput> | null = null;

/** The web addresses the app opens; asked for once, and again after a failure. */
export function appLinks(): Promise<GetAppLinksOutput> {
  if (!cached) {
    cached = getAppLinks().catch((error: unknown) => {
      cached = null;
      throw error;
    });
  }
  return cached;
}

/** Opens a web page over the app. Returns false when it could not be opened. */
export async function openUrl(url: string): Promise<boolean> {
  try {
    await WebBrowser.openBrowserAsync(url);
    return true;
  } catch {
    return false;
  }
}

export async function openAppLink(key: keyof GetAppLinksOutput): Promise<boolean> {
  try {
    const links = await appLinks();
    return await openUrl(links[key]);
  } catch {
    return false;
  }
}
