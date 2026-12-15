import bmsRobotics from "../../src/data/diagnosticsguides/bmsRobotics.json" with { type: "json" };
import platformScope from "../_lib/dg-platform-scope.json" with { type: "json" };
import bmsFocus from "../_lib/dg-bms-focus.json" with { type: "json" };
import eaiHandoff from "../_lib/dg-eai-handoff.json" with { type: "json" };
import peerCounsellingMethod from "../../src/data/diagnosticsguides/peerCounsellingMethod.json" with { type: "json" };
import { reservationInventory } from "../../src/lib/diagnosticsguides/institutionalReservations.mjs";
import householdKnowledgeMappings from "../../src/data/diagnosticsguides/householdKnowledgeMappings.json" with { type: "json" };
import library from "../../src/data/diagnosticsguides/library.json" with { type: "json" };
import householdGapPacks from "../../src/data/diagnosticsguides/householdGapPacks.json" with { type: "json" };
import bmsDigitalSkillsAI from "../../src/data/diagnosticsguides/bmsDigitalSkillsAI.json" with { type: "json" };
import bmsITSupport from "../../src/data/diagnosticsguides/bmsITSupport.json" with { type: "json" };
import bmsNetworkingWiFi from "../../src/data/diagnosticsguides/bmsNetworkingWiFi.json" with { type: "json" };
import bmsCybersecurity from "../../src/data/diagnosticsguides/bmsCybersecurity.json" with { type: "json" };
import peerCareerPaths from "../../src/data/diagnosticsguides/peerCareerPaths.json" with { type: "json" };
import videoDigitalSkillsAI from "../../src/data/diagnosticsguides/videoDigitalSkillsAI.json" with { type: "json" };
import videoITSupport from "../../src/data/diagnosticsguides/videoITSupport.json" with { type: "json" };
import videoNetworkingWiFi from "../../src/data/diagnosticsguides/videoNetworkingWiFi.json" with { type: "json" };
import videoCybersecurity from "../../src/data/diagnosticsguides/videoCybersecurity.json" with { type: "json" };
import videoRobotics from "../../src/data/diagnosticsguides/videoRobotics.json" with { type: "json" };
import videoPeerCareers from "../../src/data/diagnosticsguides/videoPeerCareers.json" with { type: "json" };
import videoHouseholdSupplement from "../../src/data/diagnosticsguides/videoHouseholdSupplement.json" with { type: "json" };

// DG-OR03E-01: private, read-only inventory. Never publish from this route.
const ORIGIN = "https://onocra.com";
const ROUTE = "/admin/diagnosticsguides";
const COOKIE = "__Host-onocra-review-admin";
const HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store, private, max-age=0",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
};
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[c]);
const response = (body, status = 200, extra = {}) => new Response(body, { status, headers: { ...HEADERS, ...extra } });
const curricula = { bmsDigitalSkillsAI, bmsITSupport, bmsNetworkingWiFi, bmsCybersecurity, bmsRobotics };
const archives = { videoDigitalSkillsAI, videoITSupport, videoNetworkingWiFi, videoCybersecurity, videoRobotics, videoPeerCareers, videoHouseholdSupplement };

// Operational records reference the existing central plan; they are not products, courses, campaigns or accounts.
export function buildOperationalControls() {
  const plan = library.institutionalReservationPlan;
  const reservations = reservationInventory(plan).map(p => ({
    ...p,
    title: {
      en: p.id + " · " + (p.format === "vertical" ? "Vertical institutional reservation" : "Horizontal institutional reservation"),
      de: p.id + " · " + (p.format === "vertical" ? "Vertikale institutionelle Werbefläche" : "Horizontale institutionelle Werbefläche"),
    },
    status: "inactive-reservation",
    source: "library.institutionalReservationPlan",
    excludedContexts: plan.excludedContexts,
    requiredBeforeActivation: ["Separate commercial authorization", "Safeguarding and privacy review", "Institutional eligibility and contract", "Placement and disclosure verification"],
    publicationAllowed: false,
  }));
  const services = [
    {
      id: "PEER-SERVICE",
      priorityFocus: ["Cybersecurity", "Robotics and automation"],
      priorityAudienceScope: "worldwide",
      priorityEvidenceMarkets: ["US", "UK", "DE"],
      progressionPolicy: "Guide interested candidates worldwide to independently selected external institutions after free foundations, subject to provider eligibility; country is optional context, no affiliation claims or personal data transfer.",
      title: { en: "Peer Guidance service readiness", de: "Betriebsbereitschaft der Peer-Beratung" },
      status: "preview-only-review-held",
      source: "peerCounsellingMethod.json",
      methodStatus: peerCounsellingMethod.status,
      inputPolicy: peerCounsellingMethod.inputPolicy,
      pathwayCount: peerCareerPaths.pathways.length,
      requiredBeforeActivation: ["Review methodology and regional sources", "Verify safeguarding and adult-only personalised guidance", "No persistent assessment answers", "No employment or aptitude claims", "Separate authorization for live counselling"],
      publicationAllowed: false,
    },
    {
      id: "BMS-SERVICE",
      priorityFocus: ["Cybersecurity", "Robotics and automation"],
      priorityAudienceScope: "worldwide",
      priorityEvidenceMarkets: ["US", "UK", "DE"],
      trainingBoundary: "Globally accessible free introductory foundations for these specialist pathways; preserve existing supporting skills and separate EAI programme.",
      title: { en: "BMS training and institutional readiness", de: "Betriebsbereitschaft von BMS und Lerninstitutionen" },
      status: "preview-only-review-held",
      source: "library.courses and BMS curricula",
      courseCount: library.courses.length,
      lessonCount: Object.values(curricula).reduce((n,c) => n+c.lessons.length,0),
      coursePolicy: library.policy.coursePolicy,
      requiredBeforeActivation: ["Approve course materials and translations", "Verify institutional eligibility and permissions", "No accreditation or partnership claims without evidence", "No child accounts or worksheet uploads", "Separate authorization for paid training"],
      publicationAllowed: false,
    },
  ];
  const handoffs = [
    {
      id: "DP-PRODUCTS",
      audienceScope: "worldwide",
      commercialEligibility: "country-specific readiness and delivery validation required",
      title: { en: "Digital Parenting product handoff", de: "Übergabe der Produkte zur Medienerziehung" },
      status: "parallel-workstream-handoff-pending",
      owner: "Parallel Digital Parenting / Ethical AI workstream",
      plannedDownloadableProducts: 6,
      targetDate: "2027-01-05",
      scope: "Direct downloadable products remain in the Digital Parenting Hub; central D&G tracks readiness only. No second catalogue, checkout or delivery engine.",
      source: "2026-12-15 agreed working plan; individual product registry pending handoff",
      requiredBeforeActivation: ["Receive authoritative product identifiers and file evidence", "Verify English and German content", "Verify pricing, tax, consumer terms and delivery", "Confirm safeguarding and rights", "Separate commercial approval"],
      publicationAllowed: false,
    },
    {
      id: "EAI-TRAINING",
      audienceScope: "worldwide",
      priorityEvidenceMarkets: ["US", "UK", "DE"],
      title: { en: "Ethical AI and Digital Parenting training handoff", de: "Übergabe der Schulungen zu ethischer KI und Medienerziehung" },
      status: library.externalProgramme.integrationStatus,
      owner: library.externalProgramme.owner,
      courseIds: library.externalProgramme.courseIds,
      plannedFreeCourses: 4,
      plannedPaidCourses: 2,
      targetDate: "2027-01-05",
      duplicateCourseCreation: false,
      source: "library.externalProgramme and 2026-12-15 agreed working plan",
      requiredBeforeActivation: ["Receive reviewed course assets and authoritative identifiers", "Map existing D&G topic keys without duplication", "Validate access classification and translations", "Free training only if paid readiness is incomplete", "Separate authorization for paid access"],
      publicationAllowed: false,
    },
  ];
  return { reservations, services, handoffs };
}

export function buildEaiHandoff() {
  const expected = library.externalProgramme.courseIds;
  const actual = eaiHandoff.courses.map(c => c.id);
  if (actual.length !== expected.length || new Set(actual).size !== expected.length || expected.some(id => !actual.includes(id))) {
    throw new Error("EAI programme IDs do not match central registry");
  }
  if (eaiHandoff.products.length !== 6 || new Set(eaiHandoff.products.map(p => p.id)).size !== 6) throw new Error("Invalid EAI product handoff");
  const project = r => {
    if (r.publicationAllowed !== false || !r.sourceRefs.length || r.sourceRefs.some(ref => !Object.hasOwn(eaiHandoff.sources,ref))) throw new Error("Invalid EAI source handoff");
    return {...r, audienceScope:eaiHandoff.audienceScope, priorityEvidenceMarkets:eaiHandoff.priorityEvidenceMarkets, owner:eaiHandoff.owner, snapshotDate:eaiHandoff.snapshotDate, targetDate:eaiHandoff.targetDate,
      targetConditional:true, sourceSnapshot:r.sourceRefs.map(ref => eaiHandoff.sources[ref]),
      releaseBoundary:"Reference-only; no public delivery or commercial activation via D&G. Review the owning workstream and refresh source pins before relying on this snapshot."};
  };
  return { courses:eaiHandoff.courses.map(project), products:eaiHandoff.products.map(project) };
}

export function buildPlatformScope() {
  if (platformScope.audienceScope !== "worldwide" || platformScope.routing.allOnocraVisitorsWelcome !== true || platformScope.routing.directVisitorsWelcome !== true || platformScope.routing.duplicateTrainingOrProductEngine !== false || platformScope.safeguards.commercialActivationSeparate !== true || platformScope.unchanged.existingPublicationAndCommercialGates !== true || eaiHandoff.audienceScope !== "worldwide") throw new Error("Invalid global D&G scope");
  return platformScope;
}

export function buildBmsFocus() {
  const {pathways, providers} = bmsFocus;
  if (bmsFocus.audienceScope !== "worldwide" || bmsFocus.accessPolicy?.geoBlocking !== false || bmsFocus.accessPolicy?.personalDataTransfer !== false || bmsFocus.accessPolicy?.countrySelection !== "optional-context-only" || pathways.some(p=>p.audienceScope!=="worldwide") || providers.some(p=>p.audienceScope!=="international-provider-eligibility-conditional" || !p.eligibilityPolicy)) throw new Error("Invalid BMS global access policy");
  const providerIds = new Set(providers.map(p => p.id));
  const lessonIds = new Set(Object.values(curricula).flatMap(c => c.lessons.map(l => l.id)));
  if (providers.length !== 4 || providerIds.size !== providers.length || pathways.length !== 2 ||
      new Set(pathways.map(p=>p.id)).size !== 2 ||
      providers.some(p=>p.relationship!=="none-established"||p.referralEnabled!==false||p.affiliateTracking!==false||p.publicationAllowed!==false) ||
      pathways.some(p=>p.access!=="free"||p.level!=="introductory-only"||p.publicationAllowed!==false||
        p.providerIds.length!==2||p.providerIds.some(id=>!providerIds.has(id))||
        p.modules.some(m=>(m.reuseLessonIds??[]).some(id=>!lessonIds.has(id)))||
        (p.existingPeerPathwayId!==null&&!peerCareerPaths.pathways.some(r=>r.id===p.existingPeerPathwayId)))) {
    throw new Error("Invalid BMS priority strategy");
  }
  return bmsFocus;
}

export function buildEditorialInventory(includeRecords = false) {
  const rows = [];
  const seen = new Set();
  function add(dataset, kind, records) {
    for (const record of records) {
      const id = record.id ?? record.resourceId ?? record.issueId;
      const key = dataset + ":" + kind + ":" + id;
      if (typeof id !== "string" || !id.trim() || seen.has(key)) throw new Error("Invalid editorial record identity");
      seen.add(key);
      const title = record.title;
      const bilingual = typeof title === "object" && title !== null;
      rows.push({
        key, dataset, kind, id,
        en: bilingual ? title.en ?? "" : typeof title === "string" ? title : record.topicKey ?? record.publisher ?? id,
        de: bilingual ? title.de ?? "" : "",
        sourceStatus: String(record.status ?? record.reviewStatus ?? "unverified"),
        titleCoverage: bilingual && typeof title.en === "string" && title.en.trim() && typeof title.de === "string" && title.de.trim() ? "EN + DE titles" : "Language review needed",
        gate: "Held",
        ...(includeRecords ? { record } : {}),
      });
    }
  }
  add("library", "Resource", library.resources);
  add("library", "Course", library.courses);
  add("library", "Diagnostic pack", library.packs);
  add("householdGapPacks", "Diagnostic pack", householdGapPacks.packs);
  add("householdGapPacks", "Source", householdGapPacks.sources);
  for (const [name, data] of Object.entries(curricula)) {
    add(name, "Lesson", data.lessons);
    add(name, "Source", data.sources);
  }
  add("peerCareerPaths", "Career pathway", peerCareerPaths.pathways);
  add("peerCareerPaths", "Credential", peerCareerPaths.credentials);
  add("peerCareerPaths", "Source", peerCareerPaths.sources);
  for (const [name, data] of Object.entries(archives)) add(name, "Video", data.videos);
  const controls = buildOperationalControls();
  add("institutional", "Institutional reservation", controls.reservations);
  add("institutional", "Service control", controls.services);
  add("programmeHandoffs", "Programme handoff", controls.handoffs);
  const eai = buildEaiHandoff();
  add("eaiHandoff", "External training reference", eai.courses);
  add("eaiHandoff", "Digital product reference", eai.products);
  const focus = buildBmsFocus();
  add("bmsFocus", "Priority training pathway", focus.pathways);
  add("bmsFocus", "Prospective institution", focus.providers);
  return rows;
}

export async function sessionFor(request, env) {
  const token = (request.headers.get("Cookie") || "").split(";").map((s) => s.trim())
    .find((s) => s.startsWith(COOKIE + "="))?.slice(COOKIE.length + 1) || "";
  const password = env.REVIEW_ADMIN_PASSWORD;
  if (!/^[a-f0-9]{64}$/.test(token) || typeof password !== "string" ||
      password.length < 24 || password.length > 256 || !env.REVIEW_DB) return null;
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const hash = Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode("session:" + token))),
    (b) => b.toString(16).padStart(2, "0")).join("");
  return env.REVIEW_DB.prepare("SELECT csrf, expires_at FROM review_admin_sessions WHERE token_hash=? AND expires_at>?")
    .bind(hash, Math.floor(Date.now() / 1000)).first();
}

export async function editorialRevision() {
  // Conservative dependency policy: any change in the covered registry invalidates all prior reviews.
  const material = JSON.stringify([library, householdGapPacks, householdKnowledgeMappings, curricula, peerCareerPaths, archives, peerCounsellingMethod, buildOperationalControls(), eaiHandoff, buildBmsFocus(), buildPlatformScope()]);
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(material));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

function page(body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>D&amp;G Editorial Administration | ONOCRA</title><style>
*{box-sizing:border-box}body{margin:0;background:#f2f5f1;color:#20362c;font:15px/1.5 system-ui,sans-serif}header{background:#123529;color:white;border-bottom:3px solid #b38c43;padding:20px 5%;font:700 23px Georgia,serif}main{max-width:1360px;margin:auto;padding:24px}h1,h2{font-family:Georgia,serif}a{color:#194c3a}section{background:white;border:1px solid #d9e4dc;border-radius:12px;padding:18px;margin:16px 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.tile{border:1px solid #d9e4dc;padding:12px;border-radius:8px}.tile strong{display:block;font-size:24px}form{display:flex;gap:12px;flex-wrap:wrap;align-items:end}label{display:grid;gap:4px}input,select,button{font:inherit;padding:8px;max-width:100%;border:1px solid #899b90;border-radius:6px}button{background:#194c3a;color:white;cursor:pointer}.scroll{overflow:auto}table{border-collapse:collapse;width:100%;min-width:820px}th,td{text-align:left;padding:10px;border-bottom:1px solid #d9e4dc;vertical-align:top;overflow-wrap:anywhere}small{color:#53685d}.hold{font-weight:600;color:#815b24}nav{display:flex;gap:18px;flex-wrap:wrap}
</style></head><body><header>ONOCRA.TECH · Private Editorial Administration</header><main>${body}</main></body></html>`;
}

function dashboard(url) {
  const rows = buildEditorialInventory();
  const kinds = [...new Set(rows.map((r) => r.kind))].sort();
  const selected = kinds.includes(url.searchParams.get("kind")) ? url.searchParams.get("kind") : "";
  const search = (url.searchParams.get("q") || "").slice(0, 120).trim();
  const term = search.toLowerCase();
  const filtered = rows.filter((r) => (!selected || r.kind === selected) &&
    (!term || [r.id, r.dataset, r.en, r.de, r.sourceStatus].some((v) => v.toLowerCase().includes(term))));
  const size = 50;
  const maxPage = Math.max(1, Math.ceil(filtered.length / size));
  const p = Number(url.searchParams.get("page"));
  const current = Number.isSafeInteger(p) ? Math.min(maxPage, Math.max(1, p)) : 1;
  const link = (n) => esc(ROUTE + "?" + new URLSearchParams({ kind: selected, q: search, page: String(n) }));
  const tiles = [["Registered topics", library.topicRecords.length], ["Inventory records", rows.length], ["Publication actions enabled", 0],
    ...kinds.map((k) => [k, rows.filter((r) => r.kind === k).length])];
  const table = filtered.slice((current - 1) * size, current * size).map((r) =>
    `<tr><td>${esc(r.kind)}<br><small>${esc(r.dataset)}</small></td><td>${esc(r.en)}<br>${esc(r.de)}<br><small>${esc(r.id)}</small><br><a href="${esc("/admin/diagnosticsguides-review?" + new URLSearchParams({ key: r.key }))}">Review &amp; history</a><br><a href="${esc("/admin/diagnosticsguides-release?" + new URLSearchParams({ key: r.key }))}">Release controls</a></td><td>${esc(r.sourceStatus)}</td><td>${esc(r.titleCoverage)}</td><td class="hold">Held</td></tr>`).join("");
  return page(`<nav><a href="/admin/reviews">Reviews administration</a><a href="/admin/notifications">Subscriber notifications</a><a href="/admin/diagnosticsguides-readiness">Database readiness</a></nav>
<h1>D&amp;G Central Editorial Inventory</h1><p>DG-OR04A · Read-only source registry; private review history available per record. No content, advertising, counselling, payments or AI services are activated here.</p>
<section><h2>Inventory overview</h2><div class="grid">${tiles.map(([name,n]) => `<div class="tile"><small>${esc(name)}</small><strong>${n}</strong></div>`).join("")}</div></section>
<section><h2>Global D&amp;G and Digital Parenting scope</h2><p>Worldwide general guidance, Digital Parenting, Ethical AI education, BMS training, Peer Guidance and institutional progression are intended for both direct visitors and visitors routed from ONOCRA. English and German initially; US, UK and Germany remain priority evidence markets, not admission requirements. Device pricing and comparisons retain their existing markets. Local policy and emergency guidance must be jurisdiction-specific. Paid training and downloadable products remain subject to country-specific commercial and delivery readiness. Publication gates remain unchanged; public routing and delivery implementation are pending.</p></section><section><h2>Commercial and institutional readiness</h2><p>Six inactive advertising reservations; Peer Guidance and BMS service controls; two parallel programme handoffs. All ten operational records use the existing private review, quality and audit routes. Internal acceptance is never commercial authorization.</p><nav><a href="${ROUTE}?kind=Institutional+reservation">Advertising reservations</a><a href="${ROUTE}?kind=Service+control">Peer and BMS readiness</a><a href="${ROUTE}?kind=Programme+handoff">Digital Parenting and EAI handoffs</a></nav><p>Target launch 5 January 2027 is conditional. Individual product records, reviewed training assets and commercial release authorization remain with the owning workstream until handoff. Free training only if paid readiness is incomplete.</p></section><section><h2>Ethical AI and Digital Parenting handoff</h2><p>Six course references (four free and two proposed paid), six product references. Two course previews and three product drafts/previews identified in the 15 December source snapshot; other materials remain planned. Working titles and source pins are not editorial approval. Existing D&amp;G training and Digital Parenting product routes remain owned by the parallel workstream. No commercial activation.</p><nav><a href="${ROUTE}?kind=External+training+reference">Training references</a><a href="${ROUTE}?kind=Digital+product+reference">Product references</a></nav></section><section><h2>BMS and Peer Guidance — priority strategy</h2><p>Cybersecurity and robotics/automation are the two priority specialist areas. The planned free foundations and institutional gateway welcome learners worldwide, initially in English and German. US, UK and Germany remain priority evidence markets, not access restrictions. External enrolment depends on official provider eligibility and local conditions. Existing AI, networking, IT support and digital skills remain supporting foundations.</p><p>Four prospective institutions: Cisco Networking Academy, Grow with Google, Universal Robots Academy and ABB Robotics Academy. No affiliation, referral agreement, accreditation or commission is established. International learning offerings are identified; individual country eligibility, fees, language and qualification recognition remain subject to verification. Four bilingual robotics foundation lessons and four source leads are now drafted and linked to the planned BMS route; the robotics Peer Guidance profile is now linked; six robotics video candidates are now registered; full viewing, independent review and live institutional routing remain pending.</p><nav><a href="${ROUTE}?kind=Priority+training+pathway">Priority pathways</a><a href="${ROUTE}?kind=Prospective+institution">Prospective institutions</a></nav></section><section><h2>Editorial queue</h2><p>Source status is not an approval. Title coverage is not translation certification. All records remain held for public delivery by this console.</p>
<form action="${ROUTE}" method="get"><label>Content category<select name="kind"><option value="">All categories</option>${kinds.map((k) => `<option value="${esc(k)}"${k === selected ? " selected" : ""}>${esc(k)}</option>`).join("")}</select></label><label>Search<input name="q" maxlength="120" value="${esc(search)}"></label><button>Filter</button><a href="${ROUTE}">Reset</a></form>
<p>${filtered.length} matches · Page ${current} of ${maxPage}</p><div class="scroll"><table><thead><tr><th>Category</th><th>Title / ID</th><th>Source status</th><th>Title language coverage</th><th>Console gate</th></tr></thead><tbody>${table || '<tr><td colspan="5">No matching records.</td></tr>'}</tbody></table></div><nav>${current > 1 ? `<a href="${link(current-1)}">Previous</a>` : ""}${current < maxPage ? `<a href="${link(current+1)}">Next</a>` : ""}</nav></section>
<section><h2>Next editorial controls</h2><p>Review decisions and D1 audit history are handled by the private review route. Quality checks and separate release decisions are available through each record. Public delivery remains disconnected. The legacy local library prototype is not a production publishing authority. Institutional reservations, service readiness and parallel programme handoffs are connected as internal review records. These are not live campaigns, product listings, or service authorizations.</p></section>`);
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (url.origin !== ORIGIN || url.pathname !== ROUTE) return response("Not found", 404);
  if (request.method !== "GET") return response("Method not allowed", 405, { Allow: "GET" });
  try {
    if (!await sessionFor(request, env)) return response(page('<h1>Private administration</h1><p><a href="/admin/reviews">Sign in to ONOCRA administrator access.</a></p>'), 401);
    return response(dashboard(url));
  } catch {
    return response(page("<h1>Administration unavailable</h1><p>Private inventory could not be loaded.</p>"), 503);
  }
}
