// ORPMS V1.0: presentation registry only; existing route authorization remains authoritative.
export const ORPMS_MODULES = Object.freeze([
  { id: "reviews", title: "Reviews & Assessments", sections: ["reviews"], state: "active", icon: "★" },
  { id: "gallery", title: "Galleries Management", sections: ["gallery-control"], state: "active", icon: "▦" },
  { id: "dg", title: "Diagnostics & Guides", sections: ["dg", "readiness"], state: "active", icon: "◇" },
  { id: "content", title: "Content Development", sections: ["articles"], state: "active", icon: "▤" },
  { id: "analytics", title: "Content Analytics", sections: ["analytics"], state: "active", icon: "▥" },
  { id: "communications", title: "Subscriber Communications", sections: ["notifications"], state: "active", icon: "✉" },
  { id: "seo", title: "SEO Management", sections: [], state: "planned", icon: "⌕" },
  { id: "commercial", title: "Commercial Management", sections: [], state: "planned", icon: "◈" },
]);
