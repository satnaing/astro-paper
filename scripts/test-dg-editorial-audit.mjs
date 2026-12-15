import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { buildEditorialInventory, editorialRevision } from "../functions/admin/diagnosticsguides.js";
import { effectiveState, onRequest } from "../functions/admin/diagnosticsguides-review.js";

const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE review_admin_sessions(token_hash TEXT PRIMARY KEY, csrf TEXT, expires_at INTEGER)");
const migration = readFileSync(new URL("./sql/dg-editorial-audit-v1.sql", import.meta.url), "utf8");
db.exec(migration);
db.exec(migration);
const token = "a".repeat(64);
const csrf = "b".repeat(64);
const secret = "test-only-admin-password-not-for-production";
const encoder = new TextEncoder();
const cryptoKey = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
const hash = Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, encoder.encode("session:" + token))), b => b.toString(16).padStart(2, "0")).join("");
db.prepare("INSERT INTO review_admin_sessions VALUES (?,?,?)").run(hash, csrf, Math.floor(Date.now()/1000)+3600);
const binding = { prepare(sql) { return { bind(...args) {
  const q = db.prepare(sql);
  return {
    first: async () => q.get(...args) ?? null,
    all: async () => ({results: q.all(...args)}),
    run: async () => ({meta: {changes: Number(q.run(...args).changes)}}),
  };
}}; }};
const env = { REVIEW_DB: binding, REVIEW_ADMIN_PASSWORD: secret, DG_EDITORIAL_WRITES_ENABLED: "true" };
const route = "https://onocra.com/admin/diagnosticsguides-review";
const cookie = "__Host-onocra-review-admin=" + token;
const key = buildEditorialInventory()[0].key;
const revision = await editorialRevision();
assert.match(revision, /^[a-f0-9]{64}$/);
assert.equal(await editorialRevision(), revision);
assert.equal(effectiveState(null, revision), "Unreviewed");
assert.match(effectiveState({source_revision: "0".repeat(64), decision: "archived"}, revision), /Re-review required/);
const url = route + "?" + new URLSearchParams({key});
const get = (u = url, e = env, h = {Cookie: cookie}) => onRequest({request: new Request(u,{headers:h}),env:e});
const post = (overrides = {}, options = {}) => onRequest({request: new Request(route,{method:"POST",
  headers: {Cookie: cookie, Origin: "https://onocra.com", ...options.headers},
  body: new URLSearchParams({key, revision, expected:"0", decision:"in-review",note:"Inspect source and translation",csrf,...overrides})
}),env:options.env ?? env});
const count = () => db.prepare("SELECT COUNT(*) AS n FROM dg_editorial_events").get().n;
assert.equal((await get(url,env,{})).status,401);
assert.equal((await get(url.replace("onocra.com","preview.pages.dev"))).status,404);
assert.equal((await get(route+"?key=unknown")).status,404);
const first = await get();
assert.equal(first.status,200);
assert.match(await first.text(),/Unreviewed/);
assert.match(first.headers.get("Cache-Control"), /no-store/);
assert.equal((await post({}, {env:{...env,DG_EDITORIAL_WRITES_ENABLED:"false"}})).status,403);
assert.equal((await post({}, {headers:{Origin:"https://other.example"}})).status,403);
assert.equal((await post({csrf:"wrong"})).status,403);
assert.equal((await post({revision:"0".repeat(64)})).status,409);
assert.equal((await post({decision:"published"})).status,400);
assert.equal((await post({decision:"toString"})).status,400);
assert.equal((await post({note:" "})).status,400);
assert.equal((await post({expected:"-1"})).status,400);
assert.equal((await post({key:"unknown"})).status,404);
assert.equal(count(),0);
assert.equal((await post()).status,303);
assert.equal(count(),1);
assert.equal((await post()).status,409);
assert.equal(count(),1);
const event = db.prepare("SELECT * FROM dg_editorial_events").get();
assert.equal(event.actor,"shared-onocra-admin");
assert.equal(event.source_revision,revision);
assert.equal((await post({expected:String(event.event_id),decision:"review-completed",note:"<script>reviewed</script>"})).status,303);
assert.equal(count(),2);
const page = await (await get()).text();
assert.match(page,/Review completed — not approved for publication/);
assert.match(page,/&lt;script&gt;reviewed/);
assert.doesNotMatch(page,/<script>/);
assert.throws(()=>db.exec("UPDATE dg_editorial_events SET note='changed'"), /append-only/);
assert.throws(()=>db.exec("DELETE FROM dg_editorial_events"), /append-only/);
assert.equal(count(),2);
const disabled = await (await get(url,{...env,DG_EDITORIAL_WRITES_ENABLED:"false"})).text();
assert.match(disabled,/writes disabled/);
assert.doesNotMatch(disabled,/name="csrf"/);
db.exec("UPDATE review_admin_sessions SET expires_at=1");
assert.equal((await post()).status,401);
assert.equal((await get()).status,401);
db.close();
