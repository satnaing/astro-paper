// Stable private operational checklist. Automatic controls cannot be manually overridden.
export const DOMAINS = Object.freeze({
  phones: "Mobile Phones",
  tablets: "Tablets",
  computers: "Computers & Laptops",
  general: "Cross-platform launch",
  parenting: "Digital Parenting",
  guides: "Diagnostics & Guides",
});

export const TASKS = Object.freeze([
  { id: "p-inventory", domain: "phones", lane: "mandatory", title: "Reconcile model inventory", auto: "inventory" },
  { id: "p-images", domain: "phones", lane: "mandatory", title: "Integrate model image candidates", auto: "images" },
  { id: "p-specs", domain: "phones", lane: "mandatory", title: "Populate descriptive specifications", auto: "specs" },
  { id: "p-prices", domain: "phones", lane: "mandatory", title: "Complete indicative prices across US, UK and Germany", auto: "prices" },
  { id: "p-gallery-review", domain: "phones", lane: "mandatory", title: "Review gallery pricing ranges, source labels and mobile layout" },
  { id: "p-step4-handoff", domain: "phones", lane: "mandatory", title: "Validate gallery-to-Step 4 comparison handoff" },
  { id: "p-step4-cosmetics", domain: "phones", lane: "mandatory", title: "Finalise Step 4 presentation and selected model details" },
  { id: "p-step5-cosmetics", domain: "phones", lane: "mandatory", title: "Finalise Step 5 GL, VM, reviews and verdict presentation" },
  { id: "p-engine", domain: "phones", lane: "mandatory", title: "Connect Step 4 to Step 5 and validate evidence-gated verdicts" },
  { id: "t-inventory", domain: "tablets", lane: "mandatory", title: "Review tablet inventory and reconcile exact model variants" },
  { id: "t-images", domain: "tablets", lane: "mandatory", title: "Integrate tablet image candidates", auto: "images" },
  { id: "t-specs", domain: "tablets", lane: "mandatory", title: "Complete displayed tablet specification fields", auto: "specs" },
  { id: "t-prices", domain: "tablets", lane: "mandatory", title: "Complete indicative tablet pricing references", auto: "prices" },
  { id: "t-validation", domain: "tablets", lane: "mandatory", title: "Validate cellular variants, regional evidence and final price policy" },
  { id: "t-handoff", domain: "tablets", lane: "mandatory", title: "Finalise tablet comparison flow, Step 4 and Step 5" },
  { id: "dp-launch", domain: "parenting", lane: "mandatory", title: "Complete and review launch Digital Parenting content and navigation" },
  { id: "dg-launch", domain: "guides", lane: "mandatory", title: "Review launch-approved D&G inventory, quality and release gates" },
  { id: "launch-cross", domain: "general", lane: "mandatory", title: "Complete bilingual mobile, desktop, access and navigation checks" },
  { id: "launch-signoff", domain: "general", lane: "mandatory", title: "Review launch-critical controls and record launch sign-off" },
  { id: "s01-tests", domain: "phones", lane: "supplementary", title: "S01 — Research seven independent performance measurements" },
  { id: "s02-regional", domain: "phones", lane: "supplementary", title: "S02 — Strengthen regional variant and source verification" },
  { id: "s03-enrichment", domain: "phones", lane: "supplementary", title: "S03 — Progressively enrich GL, VM and verdict evidence" },
  { id: "s-computers", domain: "computers", lane: "supplementary", title: "Develop computer model inventory and gallery readiness when scheduled" },
]);

export function automaticCheck(task, snapshot) {
  const data = snapshot.domains?.[task.domain];
  if (!data || data.status !== "audited" || !Number.isSafeInteger(data.modelCount) || data.modelCount < 1) return { done: false, detail: "Deployment audit unavailable" };
  const pair = {
    inventory: [data.modelCount, data.expectedModels],
    images: [data.images, data.modelCount],
    specs: [data.specPresent, data.specTotal],
    prices: [data.pricePresent, data.priceTotal],
  }[task.auto];
  if (!pair || !pair.every(Number.isSafeInteger) || pair[1] < 1 || pair[0] < 0 || pair[0] > pair[1]) return { done: false, detail: "Not yet verified" };
  return { done: pair[0] === pair[1], detail: pair.join(" / ") };
}
export function taskRows(snapshot, events = []) {
  const latest = new Map();
  for (const e of events) {
    if (!latest.has(e.task_id) || latest.get(e.task_id).event_id < e.event_id) latest.set(e.task_id, e);
  }
  return TASKS.map(task => {
    const event = latest.get(task.id);
    const automatic = task.auto ? automaticCheck(task, snapshot) : null;
    return {
      ...task,
      status: automatic ? (automatic.done ? "completed" : "pending") : event?.status === "completed" ? "completed" : "pending",
      detail: automatic?.detail ?? (event ? "Administrator recorded" : "Awaiting administrator review"),
      head: task.auto ? 0 : event?.event_id ?? 0,
      note: task.auto ? "" : event?.note ?? "",
      date: task.auto ? null : event?.created_at ?? null,
    };
  });
}

const q = (db, sql, ...args) => db.prepare(sql).bind(...args);
export async function inspectRegistry(db) {
  try {
    const objects = (await q(db, "SELECT name,type FROM sqlite_master WHERE tbl_name=?", "gallery_control_task_events").all()).results ?? [];
    const expected = [["gallery_control_task_events", "table"], ["gallery_control_task_head", "index"], ["gallery_control_task_no_update", "trigger"], ["gallery_control_task_no_delete", "trigger"]];
    if (!expected.every(([name, type]) => objects.some(o => o.name === name && o.type === type))) return { ready: false, events: [] };
    const columns = (await q(db, "PRAGMA table_info(gallery_control_task_events)").all()).results ?? [];
    if (!["event_id", "task_id", "status", "note", "actor", "created_at"].every(name => columns.some(c => c.name === name))) return { ready: false, events: [] };
    const events = (await q(db, `SELECT e.event_id,e.task_id,e.status,e.note,e.created_at FROM gallery_control_task_events e
      WHERE e.event_id=(SELECT MAX(x.event_id) FROM gallery_control_task_events x WHERE x.task_id=e.task_id)`).all()).results ?? [];
    return { ready: true, events };
  } catch {
    return { ready: false, events: [] };
  }
}

