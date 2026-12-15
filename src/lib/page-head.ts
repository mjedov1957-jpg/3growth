import { BRAND_NAME } from "./site-config";

export function pageHead(title: string, description: string) {
  const fullTitle = `${title} | ${BRAND_NAME}`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:site_name", content: BRAND_NAME },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
