/** The address people open in a browser: the configured site, else the request's own origin. */
export function siteUrl(request: Request): string {
  const configured = process.env["LOVABLE_SITE_URL"];
  const base = configured && configured.length > 0 ? configured : new URL(request.url).origin;
  return base.replace(/\/+$/, "");
}
