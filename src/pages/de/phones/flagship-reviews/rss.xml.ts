// COPY IDENTICAL CONTENTS to both:
// src/pages/phones/flagship-reviews/rss.xml.ts
// src/pages/de/phones/flagship-reviews/rss.xml.ts
// Static, public RSS 2.0 feed; no email service, account, package or D1 needed.
// Add a new item with a unique stable id when an actual review round is published.
// Do not publish unvalidated results or fabricated dates.
import type { APIRoute } from "astro";

export const prerender = true;

const xml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    char =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[char] ?? char
  );

const reviewUpdates = [
  {
    id: "opening-2026-12-a1-s1",
    anchor: "discussion",
    title: {
      en: "Opening flagship discussion: Apple iPhone 18 Pro Max and Samsung Galaxy S26 Ultra",
      de: "Erste Smartphone-Diskussion: Apple iPhone 18 Pro Max und Samsung Galaxy S26 Ultra",
    },
    description: {
      en: "Explore the nominated models, share your experience through the ten statements and take part in the opinion poll. ONOCRA’s approach focuses on everyday households, older adults, families and independent evidence. No winner or final editorial score has been declared.",
      de: "Entdecken Sie die nominierten Modelle, teilen Sie Ihre Erfahrungen über zehn Aussagen und nehmen Sie an der Umfrage teil. ONOCRA konzentriert sich auf Alltag, ältere Menschen, Familien und unabhängige Belege. Es wurde noch kein Gewinner oder endgültiges redaktionelles Ergebnis bekannt gegeben.",
    },
  },
];

export const GET: APIRoute = ({ url }) => {
  const lang = /^\/de(?:\/|$)/.test(url.pathname) ? "de" : "en";
  const base =
    "https://onocra.com" +
    (lang === "de" ? "/de" : "") +
    "/phones/flagship-reviews/";
  const title =
    lang === "de"
      ? "ONOCRA.TECH – Smartphone-Tests"
      : "ONOCRA.TECH – Flagship Reviews";
  const description =
    lang === "de"
      ? "Unabhängige Smartphone-Recherche, Gemeinschaft und Auszeichnungen."
      : "Independent flagship research, community discussion and award updates.";
  const items = reviewUpdates
    .map(item =>
      [
        "<item>",
        "<title>" + xml(item.title[lang]) + "</title>",
        "<link>" + xml(base + "#" + item.anchor) + "</link>",
        '<guid isPermaLink="false">' +
          xml("onocra:" + lang + ":" + item.id) +
          "</guid>",
        "<description>" + xml(item.description[lang]) + "</description>",
        "</item>",
      ].join("\n")
    )
    .join("\n");
  const feed = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    "<title>" + xml(title) + "</title>",
    "<link>" + xml(base) + "</link>",
    "<description>" + xml(description) + "</description>",
    "<language>" + lang + "</language>",
    '<atom:link href="' +
      xml(base + "rss.xml") +
      '" rel="self" type="application/rss+xml"/>',
    items,
    "</channel>",
    "</rss>",
  ].join("\n");
  return new Response(feed, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
