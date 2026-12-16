import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { onRequest as collect } from "../functions/api/content-analytics.js";
import { onRequest as dashboard } from "../functions/admin/content-analytics.js";
import { countryCode, regionalGroup, validateEvent } from "../functions/_lib/content-analytics.js";

const db = new DatabaseSync(":memory:");
db.exec(readFileSync(new URL("./sql/content-analytics-v1.sql", import.meta.url), "utf8"));
const review = new DatabaseSync(":memory:");
review.exec("CREATE TABLE review_admin_sessions(token_hash TEXT PRIMARY KEY, expires_at INTEGER, csrf TEXT)");
const binding = (sqlite, kind) => ({
  prepare(sql) {
    if (kind === "review") assert.match(sql, /^SELECT /);
    const query = sqlite.prepare(sql);
    const methods = args => ({
      first: async () => query.get(...args) ?? null,
      all: async () => ({ results: query.all(...args) }),
      run: async () => query.run(...args),
    });
    return { ...methods([]), bind: (...args) => methods(args) };
  },
});
const password = "test-only-0123456789abcdefghijkl";
const token = "a".repeat(64);
const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
const hash = Buffer.from(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("session:" + token))).toString("hex");
review.prepare("INSERT INTO review_admin_sessions VALUES(?,?,?)").run(hash, Math.floor(Date.now() / 1000) + 300, "unused");
const env = { CONTENT_ANALYTICS_DB: binding(db, "analytics"), REVIEW_DB: binding(review, "review"), REVIEW_ADMIN_PASSWORD: password };
const api = "https://onocra.com/api/content-analytics";
const route = "https://onocra.com/admin/content-analytics";
const headers = { "Origin": "https://onocra.com", "Sec-Fetch-Site": "same-origin", "Content-Type": "application/json" };
const cookie = { Cookie: "__Host-onocra-review-admin=" + token };
const active = { ...env, CONTENT_ANALYTICS_ENABLED: "true" };
const payload = { contentId: "guides-hub", event: "view", language: "en" };
const send = (value = payload, options = {}) => {
  const request = new Request(options.url || api, { method: options.method || "POST", headers: options.headers || headers, body: options.method === "GET" ? undefined : JSON.stringify(value) });
  Object.defineProperty(request, "cf", { value: { country: options.country || "GB" } });
  return collect({ request, env: options.env || active });
};
const admin = (options = {}) => dashboard({ request: new Request(options.url || route, { method: options.method || "GET", headers: options.headers ?? cookie }), env: options.env || env });
assert.equal(countryCode("XX"), "ZZ");
assert.equal(countryCode("T1"), "ZZ");
assert.equal(regionalGroup("GB"), "GB");
assert.equal(regionalGroup("PK"), "Asia");
assert.equal(regionalGroup("FR"), "Other Europe");
assert.equal(regionalGroup("AE"), "Middle East");
assert.equal(validateEvent({ ...payload, email: "not-accepted" }), null);
assert.equal(validateEvent({ ...payload, contentId: "__proto__" }), null);
assert.equal((await send(payload, { env })).status, 204);
assert.equal(db.prepare("SELECT count(*) AS n FROM content_analytics_daily").get().n, 0);
assert.equal((await send(payload, { method: "GET" })).status, 405);
assert.equal((await send(payload, { url: api + "?x=1" })).status, 404);
assert.equal((await send(payload, { url: api.replace("onocra.com", "preview.pages.dev") })).status, 404);
assert.equal((await send(payload, { headers: { ...headers, Origin: "https://example.com" } })).status, 403);
assert.equal((await send(payload, { headers: { ...headers, "Sec-Fetch-Site": "cross-site" } })).status, 403);
assert.equal((await send(payload, { headers: { ...headers, "Content-Type": "text/plain" } })).status, 415);
assert.equal((await send({ ...payload, contentId: "x".repeat(800) })).status, 400);
assert.equal((await send({ ...payload, language: "fr" })).status, 400);
assert.equal((await send({ ...payload, event: "complete" })).status, 400);
assert.equal((await send({ ...payload, contentId: "private/admin" })).status, 400);
assert.equal((await admin({ headers: {} })).status, 401);
assert.equal((await admin({ method: "POST" })).status, 405);
assert.equal((await admin({ url: route.replace("onocra.com", "preview.pages.dev") })).status, 404);
assert.equal((await admin({ env: { ...env, CONTENT_ANALYTICS_DB: undefined } })).status, 503);
for (let i = 0; i < 5; i++) assert.equal((await send()).status, 204);
assert.equal((await send({ contentId: "ethical-ai-t01", event: "open", language: "de" }, { country: "DE" })).status, 204);
assert.equal(db.prepare("SELECT count FROM content_analytics_daily WHERE country='GB'").get().count, 5);
assert.equal(db.prepare("SELECT count(*) AS n FROM content_analytics_daily").get().n, 2);
const res = await admin();
assert.equal(res.status, 200);
assert.match(res.headers.get("Cache-Control"), /no-store/);
assert.match(res.headers.get("X-Robots-Tag"), /noindex/);
const html = await res.text();
assert.match(html, /Disabled — activation held/);
assert.match(html, /<td>GB<\/td><td>5<\/td>/);
assert.doesNotMatch(html, /<td>DE<\/td><td>1<\/td>/);
assert.doesNotMatch(html, /test-only|aaaaaaaaaaaaaaaa/);
const only = await (await admin({ url: route + "?country=DE" })).text();
assert.match(only, /Below reporting threshold/);
assert.doesNotMatch(only, /<td>GB<\/td>/);
const schema = db.prepare("PRAGMA table_info(content_analytics_daily)").all().map(row => row.name);
assert.deepEqual(schema, ["day", "country", "language", "area", "content_id", "event", "count"]);
review.prepare("UPDATE review_admin_sessions SET expires_at=0").run();
assert.equal((await admin()).status, 401);
db.close();
review.close();
