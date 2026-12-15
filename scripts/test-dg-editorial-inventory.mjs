import assert from "node:assert/strict";
import { buildEditorialInventory, onRequest } from "../functions/admin/diagnosticsguides.js";

const rows = buildEditorialInventory();
assert.equal(rows.length, 340);
assert.equal(new Set(rows.map((r) => r.key)).size, rows.length);
assert.ok(rows.every((r) => r.gate === "Held"));
assert.equal(rows.filter((r) => r.kind === "Video").length, 81);
assert.equal(rows.filter((r) => r.kind === "Lesson").length, 57);
assert.equal(rows.filter((r) => r.kind === "Course").length, 65);
assert.ok(rows.every((r) => !("url" in r) && !("assessment" in r)));
const origin = "https://onocra.com/admin/diagnosticsguides";
const token = "a".repeat(64);
const password = "test-only-password-not-for-production";
const headers = { Cookie: "__Host-onocra-review-admin=" + token };
let dbReads = 0;
const env = { REVIEW_ADMIN_PASSWORD: password, REVIEW_DB: {
  prepare(sql) {
    dbReads++;
    assert.match(sql, /review_admin_sessions/);
    return { bind(hash, now) {
      assert.match(hash, /^[a-f0-9]{64}$/);
      assert.ok(now > 0);
      return { first: async () => ({ expires_at: now + 100 }) };
    }};
  }
}};
const call = (url, options, e = env) => onRequest({ request: new Request(url, options), env: e });
const anon = await call(origin);
assert.equal(anon.status, 401);
assert.equal(dbReads, 0);
assert.doesNotMatch(await anon.text(), /340|Editorial queue/);
assert.equal((await call(origin, { method: "POST", headers })).status, 405);
assert.equal((await call("https://preview.pages.dev/admin/diagnosticsguides", { headers })).status, 404);
assert.equal((await call(origin, { headers }, {})).status, 401);
const ok = await call(origin + "?kind=Video", { headers });
assert.equal(ok.status, 200);
assert.match(ok.headers.get("Cache-Control"), /no-store/);
assert.match(ok.headers.get("X-Robots-Tag"), /noindex/);
const html = await ok.text();
assert.match(html, /81 matches/);
assert.match(html, /Page 1 of 2/);
assert.doesNotMatch(html, /correctOptionId|https:\/\/www\.professormesser/);
const empty = await call(origin + "?q=%3Cscript%3E", { headers });
const emptyHtml = await empty.text();
assert.match(emptyHtml, /No matching records/);
assert.doesNotMatch(emptyHtml, /<script>/);
const expired = { ...env, REVIEW_DB: { prepare: () => ({ bind: () => ({ first: async () => null }) }) } };
assert.equal((await call(origin, { headers }, expired)).status, 401);
