// Keep bookmarks to the former pages working after the move to home sections.
const destinations = new Map([
  ["/services", "services"],
  ["/philosophy", "philosophy"],
  ["/journey", "journey"],
  ["/report-sample", "report"],
  ["/contact", "contact"],
]);

export function legacyDestination(request: Request): string | undefined {
  if (request.method !== "GET" && request.method !== "HEAD") return;
  const url = new URL(request.url);
  if (url.pathname === "/favicon.ico") return "/favicon.svg";
  const section = destinations.get(url.pathname.replace(/\/$/, ""));
  return section ? `/${url.search}#${section}` : undefined;
}
