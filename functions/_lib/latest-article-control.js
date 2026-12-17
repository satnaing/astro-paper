import registry from "./latest-article-register.json" with { type: "json" };

const DAY = 86400000;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const validDate = value => typeof value === "string" && ISO_DATE.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
const dayNumber = value => Date.parse(value) / DAY;
const addDays = (date, days) => new Date((dayNumber(date) + days) * DAY).toISOString().slice(0, 10);

export const KINDS = Object.freeze({
  "published-article": "Published article",
  "editorial-preview": "Editorial preview",
  "hub-article": "Hub reading item",
  "topic-summary": "Topic summary",
});

// Records stay private; the public articles and publication workflow are unchanged.
export function articleInventory(today = new Date().toISOString().slice(0, 10), data = registry) {
  if (!validDate(today)) throw new Error("Invalid review date");
  const ids = new Set();
  const rows = data.records.map(record => {
    if (ids.has(record.id) || !Object.hasOwn(KINDS, record.kind) || ![7, 14, 30].includes(record.reviewEveryDays) || !validDate(record.initialReviewDue)) throw new Error("Invalid article register");
    ids.add(record.id);
    let completed = null;
    let previous = "";
    for (const event of record.reviewHistory) {
      if (!validDate(event.date) || event.date < previous || event.date > today || !["updated", "verified-no-change", "update-required"].includes(event.outcome) || typeof event.note !== "string" || !event.note.trim()) throw new Error("Invalid review history");
      previous = event.date;
      // Unresolved findings remain due; they never reset the maintenance clock.
      if (event.outcome !== "update-required") completed = event;
    }
    const latest = record.reviewHistory.at(-1);
    const nextDue = completed ? addDays(completed.date, record.reviewEveryDays) : record.initialReviewDue;
    const daysRemaining = dayNumber(nextDue) - dayNumber(today);
    const status = latest?.outcome === "update-required" ? "Action required" :
      daysRemaining < 0 ? "Overdue" :
      daysRemaining === 0 ? "Due today" :
      daysRemaining <= data.alertLeadDays ? "Due soon" : "Scheduled";
    return { ...record, kindLabel: KINDS[record.kind], lastReview: completed?.date ?? null, nextDue, daysRemaining, status,
      readingPath: "/guides/step-3/?zone=read-learn&area=" + encodeURIComponent(record.dgArea) };
  });
  return rows.sort((a,b) => Number(b.status === "Action required") - Number(a.status === "Action required") || a.nextDue.localeCompare(b.nextDue) || a.id.localeCompare(b.id));
}

export function articleAlertCounts(today) {
  const rows = articleInventory(today);
  const count = status => rows.filter(row => row.status === status).length;
  return { total: rows.length, overdue: count("Overdue"), dueToday: count("Due today"), dueSoon: count("Due soon"), actionRequired: count("Action required"), scheduled: count("Scheduled") };
}
