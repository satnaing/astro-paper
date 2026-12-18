// ONOCRA — Verified German translation registry.
// Register routes only after German content and SEO
// metadata have been implemented and validated.

export const TRANSLATED_DE_ROUTES: readonly string[] = [
  // Bilingual routes with localized server-rendered content and SEO metadata.
  // Final rendered-page and reciprocal hreflang checks are required before merge.
  "/",
  "/phones/",
  "/contact/",
  "/philosophy/",
  "/policies/",
  "/digital-parenting/",
  "/internet/",
  "/guides/",
];

export function normalizeRoute(pathname: string): string {
  const path = pathname.replace(/^\/(?:en|de)(?=\/|$)/, "").replace(/\/+$/, "");

  return path ? `${path}/` : "/";
}

export function hasGermanTranslation(pathname: string): boolean {
  return TRANSLATED_DE_ROUTES.includes(normalizeRoute(pathname));
}
