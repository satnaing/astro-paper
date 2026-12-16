import { collectionEnabled, countryCode, ORIGIN, validateEvent } from "../_lib/content-analytics.js";
const ROUTE = "/api/content-analytics";
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex, nofollow" };
const reply = status => new Response(null, { status, headers });
async function boundedJson(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 512) { await reader.cancel(); return null; }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch { return null; }
  finally { reader.releaseLock(); }
}
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (url.origin !== ORIGIN || url.pathname !== ROUTE || url.search) return reply(404);
  if (request.method !== "POST") return reply(405);
  // Off until independent privacy/consent, staging, and abuse-control checks pass.
  if (!collectionEnabled(env)) return reply(204);
  if (!env.CONTENT_ANALYTICS_DB) return reply(503);
  if (request.headers.get("Origin") !== ORIGIN || request.headers.get("Sec-Fetch-Site") !== "same-origin") return reply(403);
  if (request.headers.get("Content-Type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") return reply(415);
  const event = validateEvent(await boundedJson(request));
  if (!event) return reply(400);
  const country = countryCode(request.cf?.country);
  const day = new Date().toISOString().slice(0, 10);
  try {
    await env.CONTENT_ANALYTICS_DB.prepare(
      "INSERT INTO content_analytics_daily (day,country,language,area,content_id,event,count) VALUES (?,?,?,?,?,?,1) ON CONFLICT(day,country,language,area,content_id,event) DO UPDATE SET count=count+1"
    ).bind(day, country, event.language, event.area, event.contentId, event.event).run();
    return reply(204);
  } catch { return reply(503); }
}
