import type { APIRoute } from "astro";
import { buildPhoneGalleryFeedB54 } from "../../../lib/phoneGallerySourcesB54";
// Public structured feed; build from the authoritative modules at every deployment.
export const prerender = true;
export const GET: APIRoute = () =>
  new Response(JSON.stringify(buildPhoneGalleryFeedB54()), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
