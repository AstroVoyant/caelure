import { useEffect } from "react";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string | undefined;
  type?: string | undefined;
  noindex?: boolean | undefined;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[] | undefined;
}

const SITE = "https://voidlinks.netlify.app";

export const Seo = ({ title, description, path, image, type = "website", noindex = false, jsonLd }: SeoProps) => {
  const url = `${SITE}${path}`;
  const ogImage = image ?? `${SITE}/logo.jpg`;
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  useEffect(() => {
    document.title = title;

    const setMeta = (key: string, content: string | undefined, attribute: "name" | "property") => {
      const meta = Array.from(document.head.querySelectorAll<HTMLMetaElement>(`meta[${attribute}]`)).find(
        (element) => element.getAttribute(attribute) === key,
      );
      if (!content) {
        meta?.remove();
        return;
      }
      const target = meta ?? document.createElement("meta");
      if (!meta) {
        target.setAttribute(attribute, key);
        document.head.appendChild(target);
      }
      target.content = content;
    };

    setMeta("description", description, "name");
    setMeta("robots", noindex ? "noindex, nofollow" : undefined, "name");
    setMeta("og:type", type, "property");
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", url, "property");
    setMeta("og:image", ogImage, "property");
    setMeta("twitter:card", "summary_large_image", "name");
    setMeta("twitter:title", title, "name");
    setMeta("twitter:description", description, "name");
    setMeta("twitter:image", ogImage, "name");

    const canonical = Array.from(document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'))[0];
    const canonicalLink = canonical ?? document.createElement("link");
    canonicalLink.rel = "canonical";
    canonicalLink.href = url;
    if (!canonical) document.head.appendChild(canonicalLink);

    document.head.querySelectorAll('script[data-seo-jsonld="true"]').forEach((script) => script.remove());
    schemas.forEach((schema) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-jsonld", "true");
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [description, noindex, ogImage, schemas, title, type, url]);

  return null;
};

export default Seo;
