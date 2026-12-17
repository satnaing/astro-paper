// Shared private administration routes. No visitor data, permissions or actions.
export const ADMIN_SECTIONS = Object.freeze([
  { id: "home", href: "/admin/overview", label: "Admin home" },
  { id: "reviews", href: "/admin/reviews", label: "Reviews", detail: "Phone and computer moderation, voting and award statistics." },
  { id: "notifications", href: "/admin/notifications", label: "Notifications", detail: "Subscriber campaigns, drafts and delivery reports." },
  { id: "analytics", href: "/admin/content-analytics", label: "Content Analytics", detail: "Regional and language-based aggregate content reports." },
  { id: "dg", href: "/admin/diagnosticsguides", label: "D&amp;G Editorial Inventory", detail: "Editorial inventory, record review, quality and release controls." },

  { id: "articles", href: "/admin/latest-articles", label: "Latest articles", detail: "D&amp;G reading inventory, scheduled editorial reviews and maintenance alerts." },
  { id: "gallery-control", href: "/admin/gallery-control", label: "Gallery Inventory &amp; Readiness", detail: "Model coverage, indicative pricing, launch checklist and supplementary tasks." },

  { id: "readiness", href: "/admin/diagnosticsguides-readiness", label: "D&amp;G Database Readiness", detail: "Read-only schema and publication-hold verification." },
]);
export function adminNavigation(active, withinSection = false) {
  const links = ADMIN_SECTIONS.map(section => {
    const selected = section.id === active;
    const current = selected ? ` aria-current="${withinSection ? "location" : "page"}"` : "";
    const colors = selected
      ? "background:#204b39;color:#fffdf5;border-color:#204b39;"
      : "background:#f7f3e8;color:#234637;border-color:#bdb6a3;";
    return `<a href="${section.href}"${current} style="display:inline-block;text-decoration:none;padding:9px 14px;border:1px solid;border-radius:7px;font-weight:600;${colors}">${section.label}</a>`;
  });
  return `<nav aria-label="Administration sections" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 22px;padding:12px 0;border-bottom:1px solid #d6cdbb;">${links.join("")}</nav>`;
}
