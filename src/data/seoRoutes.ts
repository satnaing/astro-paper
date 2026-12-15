// ONOCRA SEO-V1.0 — shared sitemap and HTML robots policy.
// Exclusions affect discoverability only; all visitor journeys remain accessible.
import { hasGermanTranslation, normalizeRoute } from "./translatedRoutes";

const excludedTrees = [
  "/404/",
  "/search/",
  "/archives/",
  "/tags/",
  "/posts/",
  "/internet/article-preview/",
  // Phase II / non-core comparison services are not launch-ready.
  "/computers/gallery/",
  "/computers/reviews/",
  "/computers/flagship-reviews/",
  // Two-model development preview: keep out of search until editorial release.
  "/tablets/reviews/",
  "/internet/reviews/",
  // Retain the existing editorial preview hold until release approval.
  "/phones/flagship-reviews/",
  "/admin/",
];

const excludedExact = new Set([
  "/about/",
  "/phones/apple/",
  "/guides/step-2/",
  "/guides/step-3/",
  "/guides/step-4/",
  "/guides/step-5/",
  "/phones/reviews/who/",
  "/phones/reviews/priorities/",
  "/phones/reviews/models/",
  "/phones/reviews/verdict/",
]);

export function isSeoExcluded(pathname: string): boolean {
  const route = normalizeRoute(pathname);
  return (
    excludedExact.has(route) ||
    excludedTrees.some(prefix => route.startsWith(prefix))
  );
}

export function isGermanSeoFallback(pathname: string): boolean {
  return /^\/de(?:\/|$)/.test(pathname) && !hasGermanTranslation(pathname);
}

export function isSeoIndexable(pathname: string): boolean {
  return !isSeoExcluded(pathname) && !isGermanSeoFallback(pathname);
}

export function hasSeoLanguageAlternates(pathname: string): boolean {
  return !isSeoExcluded(pathname) && hasGermanTranslation(pathname);
}
