import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { onRequest as reviews } from "../functions/admin/reviews.js";
import { onRequest as home } from "../functions/admin/overview.js";
import { onRequest as latestArticles } from "../functions/admin/latest-articles.js";
import { onRequest as analytics } from "../functions/admin/content-analytics.js";
import { ADMIN_SECTIONS, adminNavigation } from "../functions/_lib/admin-navigation.js";

const db = new DatabaseSync(":memory:");
db.exec(`CREATE TABLE review_admin_sessions(token_hash TEXT PRIMARY KEY, csrf TEXT NOT NULL, expires_at INTEGER NOT NULL);
CREATE TABLE review_admin_login_limits(bucket TEXT NOT NULL, window_start INTEGER NOT NULL, attempts INTEGER NOT NULL, PRIMARY KEY(bucket,window_start));`);
const binding = {
  prepare(sql) {
    const query = db.prepare(sql);
    return {
      bind(...args) {
        return {
          first: async () => query.get(...args) ?? null,
          run: async () => query.run(...args),
          all: async () => ({ results: query.all(...args) }),
        };
      },
    };
  },
  batch: async stmts => {
    const result = [];
    for (const stmt of stmts) result.push(await stmt.run());
    return result;
  },
};
const env = { REVIEW_DB: binding, REVIEW_ADMIN_PASSWORD: "fixture-password-24-chars-long" };
const origin = "https://onocra.com";
const request = (path, init = {}) => new Request(origin + path, init);
const homeCall = (headers = {}, options = {}) => home({ request: request("/admin/overview", { headers, ...options }), env });
const headers = { Origin: origin, "Content-Type": "application/x-www-form-urlencoded" };
const login = password => reviews({ request: request("/admin/reviews", { method: "POST", headers, body: new URLSearchParams({ action: "login", password }) }), env });

assert.equal((await homeCall()).status, 303);
assert.equal((await homeCall()).headers.get("Location"), "/admin/reviews");
assert.equal((await home({ request: new Request("https://preview.pages.dev/admin/overview"), env })).status, 404);
assert.equal((await homeCall({}, { method: "POST" })).status, 405);
const loginPage = await (await reviews({ request: request("/admin/reviews"), env })).text();
assert.match(loginPage, /ONOCRA administration/);
assert.doesNotMatch(loginPage, /Administration sections/);
assert.equal((await login("wrong")).status, 401);
const authenticated = await login(env.REVIEW_ADMIN_PASSWORD);
assert.equal(authenticated.status, 303);
assert.equal(authenticated.headers.get("Location"), "/admin/overview");
const cookie = authenticated.headers.get("Set-Cookie");
assert.match(cookie, /HttpOnly; Secure; SameSite=Strict/);
const auth = { Cookie: cookie.split(";")[0] };
const overview = await homeCall(auth);
assert.equal(overview.status, 200);
assert.match(overview.headers.get("Cache-Control"), /no-store/);
assert.match(overview.headers.get("X-Robots-Tag"), /noindex/);
const html = await overview.text();
assert.match(html, /Administration overview/);
assert.match(html, /Database binding unavailable in this deployment/);
assert.match(html, /Collection disabled/);
assert.doesNotMatch(html, /fixture-password|review_admin_sessions/);
for (const { href } of ADMIN_SECTIONS) assert.ok(html.includes(`href="${href}"`), href);
assert.match(html, /12 registered/);
const articleResponse = await latestArticles({ request: request("/admin/latest-articles", { headers: auth }), env });
assert.equal(articleResponse.status, 200);
assert.match(articleResponse.headers.get("Cache-Control"), /no-store/);
const articleHtml = await articleResponse.text();
assert.match(articleHtml, /Latest from ONOCRA/);
assert.match(articleHtml, /LFA-001/);
assert.match(articleHtml, /Editorial preview/);
assert.match(articleHtml, /Not recorded/);
assert.match(articleHtml, /zone=read-learn&amp;area=phones/);
const signOutToken = html.match(/name="csrf" value="([a-f0-9]{64})"/)?.[1];
assert.ok(signOutToken);
const boundHome = await home({ request: request("/admin/overview", { headers: auth }), env: { ...env, CONTENT_ANALYTICS_DB: {} } });
assert.match(await boundHome.text(), /Database binding present; verify schema in analytics/);
assert.equal((await homeCall(auth, { method: "HEAD" })).status, 200);
const analyticsResponse = await analytics({ request: request("/admin/content-analytics", { headers: auth }), env });
assert.equal(analyticsResponse.status, 503);
const analyticsHtml = await analyticsResponse.text();
assert.match(analyticsHtml, /active deployment cannot see/);
assert.match(analyticsHtml, /Collection remains unavailable/);
for (const { href } of ADMIN_SECTIONS) assert.ok(analyticsHtml.includes(`href="${href}"`), href);
for (const section of ADMIN_SECTIONS) {
  const nav = adminNavigation(section.id);
  assert.equal((nav.match(/aria-current="page"/g) || []).length, 1);
  assert.ok(nav.includes(`href="${section.href}" aria-current="page"`));
}
assert.match(adminNavigation("dg", true), /aria-current="location"/);
for (const file of ["reviews", "notifications", "diagnosticsguides", "diagnosticsguides-readiness", "diagnosticsguides-review", "diagnosticsguides-quality", "diagnosticsguides-release", "content-analytics", "latest-articles"]) {
  const source = readFileSync(new URL(`../functions/admin/${file}.js`, import.meta.url), "utf8");
  assert.match(source, /adminNavigation\(/, file);
}
const badLogout = await reviews({ request: request("/admin/reviews", { method: "POST", headers: { ...headers, ...auth }, body: new URLSearchParams({ action: "logout", csrf: "invalid" }) }), env });
assert.equal(badLogout.status, 403);
const logout = await reviews({ request: request("/admin/reviews", { method: "POST", headers: { ...headers, ...auth }, body: new URLSearchParams({ action: "logout", csrf: signOutToken }) }), env });
assert.equal(logout.status, 303);
assert.equal(logout.headers.get("Location"), "/admin/reviews");
assert.equal((await homeCall(auth)).status, 303);
db.close();
