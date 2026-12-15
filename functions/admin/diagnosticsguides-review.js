import { buildEditorialInventory, editorialRevision, sessionFor } from "./diagnosticsguides.js";

const ORIGIN = "https://onocra.com";
const ROUTE = "/admin/diagnosticsguides-review";
const INVENTORY = "/admin/diagnosticsguides";
const STATES = {
  "in-review": "In review",
  "changes-required": "Changes required",
  "review-completed": "Review completed — not approved for publication",
  archived: "Archived from active review",
};
const HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store, private, max-age=0",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "same-origin",
};
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[c]);
const response = (body, status = 200, extra = {}) => new Response(body, { status, headers: { ...HEADERS, ...extra } });
const query = (db, sql, ...args) => db.prepare(sql).bind(...args);
const link = (key, before) => ROUTE + "?" + new URLSearchParams(before ? { key, before: String(before) } : { key });
const hidden = (name, value) => `<input type="hidden" name="${esc(name)}" value="${esc(value)}">`;
const latest = (db, key) => query(db, "SELECT event_id, source_revision, decision, note, actor, created_at FROM dg_editorial_events WHERE record_key=? ORDER BY event_id DESC LIMIT 1", key).first();

export function effectiveState(event, revision) {
  if (!event) return "Unreviewed";
  if (event.source_revision !== revision) return "Re-review required — registry changed";
  return STATES[event.decision] ?? "Unreviewed";
}

function equal(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return result === 0;
}

async function readForm(request) {
  if (!/^application\/x-www-form-urlencoded(?:;|$)/i.test(request.headers.get("Content-Type") || "")) throw new Error("type");
  const reader = request.body?.getReader();
  if (!reader) throw new Error("body");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let body = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 8192) { await reader.cancel(); throw new Error("size"); }
    body += decoder.decode(value, { stream: true });
  }
  const form = new URLSearchParams(body + decoder.decode());
  const fields = ["key", "revision", "expected", "decision", "note", "csrf"];
  if ([...form.keys()].length !== fields.length || fields.some((f) => form.getAll(f).length !== 1)) throw new Error("fields");
  return form;
}

function page(body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>D&amp;G Editorial Review | ONOCRA</title><style>
*{box-sizing:border-box}body{margin:0;background:#f2f5f1;color:#20362c;font:15px/1.6 system-ui,sans-serif}header{background:#123529;color:white;border-bottom:3px solid #b38c43;padding:20px 5%;font:700 23px Georgia,serif}main{max-width:1050px;margin:auto;padding:24px}h1,h2{font-family:Georgia,serif}section{background:white;border:1px solid #d9e4dc;border-radius:12px;padding:20px;margin:16px 0}a{color:#194c3a}label{display:grid;gap:5px;margin:12px 0}textarea,select,button{font:inherit;padding:9px;border:1px solid #899b90;border-radius:6px;max-width:100%}button{background:#194c3a;color:white;cursor:pointer}code,li,p{overflow-wrap:anywhere}li{margin:12px 0}small{color:#53685d}
</style></head><body><header>ONOCRA.TECH · Private Editorial Administration</header><main><nav><a href="${INVENTORY}">Central inventory</a> · <a href="/admin/reviews">Reviews administration</a></nav>${body}</main></body></html>`;
}
const message = (title, detail, status) => response(page(`<h1>${esc(title)}</h1><p>${esc(detail)}</p>`), status);

async function show(db, row, url, session, revision, enabled) {
  const event = await latest(db, row.key);
  const raw = url.searchParams.get("before");
  const before = raw === null ? Number.MAX_SAFE_INTEGER : Number(raw);
  if (!Number.isSafeInteger(before) || before < 1) return message("Invalid page", "Return to the inventory.", 400);
  const result = await query(db, "SELECT event_id, source_revision, decision, note, actor, created_at FROM dg_editorial_events WHERE record_key=? AND event_id<? ORDER BY event_id DESC LIMIT 51", row.key, before).all();
  const items = result.results ?? [];
  const history = items.slice(0, 50).map((e) => `<li><strong>${esc(STATES[e.decision])}</strong> · ${esc(new Date(e.created_at * 1000).toISOString())}<br>${esc(e.note)}<br><small>Event ${e.event_id} · ${esc(e.actor)} · Registry revision ${esc(e.source_revision)}${e.source_revision === revision ? "" : " (superseded)"}</small></li>`).join("");
  const form = enabled ? `<form action="${ROUTE}" method="post">
${hidden("key", row.key)}${hidden("revision", revision)}${hidden("expected", event?.event_id ?? 0)}${hidden("csrf", session.csrf)}
<label>Editorial decision<select name="decision" required><option value="">Select decision</option>${Object.entries(STATES).map(([k,v]) => `<option value="${esc(k)}">${esc(v)}</option>`).join("")}</select></label>
<label>Editorial note (required, max 500 characters)<textarea name="note" rows="4" maxlength="500" required></textarea></label><p>Use editorial evidence or correction notes only. Do not enter passwords, personal data, counselling records or assessment answers.</p><button>Record decision</button></form>` : "<p>Editorial writes disabled. The existing registry and history remain read-only.</p>";
  return response(page(`<h1>${esc(row.en)}</h1><p>${esc(row.de)}</p><p><code>${esc(row.key)}</code></p>
<section><h2>Review status</h2><p><strong>${esc(effectiveState(event, revision))}</strong></p><p>Source status: ${esc(row.sourceStatus)} · ${esc(row.titleCoverage)}</p><p>Registry revision: <code>${revision}</code></p><p>Publication: held. This decision does not publish, approve, remove or change any public content. Archive affects editorial status only.</p></section>
<section><h2>Content quality and bilingual review</h2><p><a href="${esc("/admin/diagnosticsguides-quality?" + new URLSearchParams({key: row.key}))}">Open eight-point quality checklist and source record</a></p><p>Editorial completion is not a quality clearance or publication approval.</p></section><section><h2>Record editorial decision</h2>${form}</section><section><h2>Append-only audit history</h2><ol>${history || "<li>No recorded decisions on this page.</li>"}</ol>${items.length > 50 ? `<a href="${esc(link(row.key, items[49].event_id))}">Older events</a>` : ""} ${raw === null ? "" : `<a href="${esc(link(row.key))}">Latest events</a>`}</section>`));
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (url.origin !== ORIGIN || url.pathname !== ROUTE) return response("Not found", 404);
  if (!["GET", "POST"].includes(request.method)) return response("Method not allowed", 405, { Allow: "GET, POST" });
  try {
    const session = await sessionFor(request, env);
    if (!session || typeof session.csrf !== "string" || !/^[a-f0-9]{64}$/.test(session.csrf)) return message("Private administration", "Sign in through Reviews administration.", 401);
    const db = env.REVIEW_DB;
    const enabled = env.DG_EDITORIAL_WRITES_ENABLED === "true";
    if (request.method === "POST" && (!enabled || request.headers.get("Origin") !== ORIGIN)) return response("Forbidden", 403);
    let form;
    if (request.method === "POST") {
      try { form = await readForm(request); } catch { return response("Invalid form", 400); }
      if (!equal(form.get("csrf"), session.csrf)) return response("Forbidden", 403);
    }
    const key = form ? form.get("key") : url.searchParams.get("key");
    const row = buildEditorialInventory().find((r) => r.key === key);
    if (!row) return message("Unknown record", "Choose a registered record from the inventory.", 404);
    const revision = await editorialRevision();
    if (!form) return await show(db, row, url, session, revision, enabled);
    const decision = form.get("decision");
    const note = form.get("note").trim();
    const expectedRaw = form.get("expected");
    const expected = Number(expectedRaw);
    if (!Object.hasOwn(STATES, decision) || !note || note.length > 500 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(note) ||
        !/^(0|[1-9][0-9]*)$/.test(expectedRaw) || !Number.isSafeInteger(expected)) return response("Invalid decision", 400);
    if (form.get("revision") !== revision) return message("Revision changed", "Reload the record and review the current registry before saving.", 409);
    // Atomic compare-and-append: a concurrent or repeated submission cannot replace newer history.
    const result = await query(db, `INSERT INTO dg_editorial_events(record_key,source_revision,decision,note,actor,created_at)
      SELECT ?,?,?,?,'shared-onocra-admin',? WHERE COALESCE((SELECT MAX(event_id) FROM dg_editorial_events WHERE record_key=?),0)=?`,
      key, revision, decision, note, Math.floor(Date.now() / 1000), key, expected).run();
    if (result.meta?.changes !== 1) return message("Review changed", "Reload the current record. No decision was saved.", 409);
    return response(null, 303, { Location: link(key) });
  } catch {
    return message("Editorial register unavailable", "Check the D1 migration and binding. No automatic migration or publication is attempted.", 503);
  }
}
