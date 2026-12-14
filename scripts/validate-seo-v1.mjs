// SEO-V1.1: verify generated HTML and sitemap without network access.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] || "dist";
const origin = "https://onocra.com";
const english = [
  "/", "/about/", "/computers/", "/contact/", "/digital-parenting/",
  "/editorial/diagnosticsguides/", "/guides/", "/internet/", "/philosophy/",
  "/phones/", "/phones/apple/", "/phones/articles/smartphone-holiday-buying-2026/",
  "/phones/gallery/", "/phones/methodology/", "/phones/reviews/",
  "/phones/reviews/generations/samsung-s26/",
  "/phones/reviews/models/samsung-galaxy-s26/",
  "/policies/", "/safety/", "/tablets/gallery/",
];
const bilingual = ["/contact/", "/philosophy/", "/phones/", "/policies/"];
const excluded = [
  "/computers/flagship-reviews/", "/computers/gallery/", "/computers/reviews/",
  ...["models", "priorities", "verdict", "who"].map(x => "/computers/reviews/" + x + "/"),
  ...[2, 3, 4, 5].map(x => "/guides/step-" + x + "/"),
  "/internet/reviews/", ...[2, 3, 4, 5].map(x => "/internet/reviews/step-" + x + "/"),
  "/phones/flagship-reviews/",
  ...["models", "priorities", "verdict", "who"].map(x => "/phones/reviews/" + x + "/"),
];
const read = p => readFileSync(join(root, p), "utf8");
const page = p => read(p.replace(/^\//, "") + "index.html");
const tags = (html, name) => [...html.matchAll(new RegExp("<" + name + "\\b[^>]*>", "gi"))].map(m => m[0]);
function attr(tag, name) {
  const m = tag.match(new RegExp("(?:^|\\s)" + name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i"));
  return m ? m[1] ?? m[2] ?? m[3] : "";
}
const links = (html, rel) => tags(html, "link").filter(t => attr(t, "rel") === rel);
const robots = html => tags(html, "meta").filter(t => attr(t, "name") === "robots").map(t => attr(t, "content")).join(",");
const title = html => html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
const expected = [...english, ...bilingual.map(p => "/de" + p)].map(p => origin + p).sort();
const actual = [...read("sitemap-0.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).sort();
assert.deepEqual(actual, expected, "Sitemap URL inventory differs");
assert.match(read("robots.txt"), /Sitemap:\s*https:\/\/onocra\.com\/sitemap-index\.xml/);
assert.match(read("robots.txt"), /Allow:\s*\//);
for (const route of bilingual) {
  const en = page(route);
  const de = page("/de" + route);
  for (const [html, lang, path] of [[en, "en", route], [de, "de", "/de" + route]]) {
    assert.equal(attr(tags(html, "html")[0], "lang"), lang, path + " language");
    assert.deepEqual(links(html, "canonical").map(t => attr(t, "href")), [origin + path], path + " canonical");
    assert.match(robots(html), /(?:^|,\s*)index(?:,|$)/, path + " indexability");
    assert.doesNotMatch(robots(html), /noindex/, path + " unexpected noindex");
    const alternates = links(html, "alternate").filter(t => attr(t, "hreflang"));
    for (const [key, value] of [["en", origin + route], ["de", origin + "/de" + route], ["x-default", origin + route]]) {
      assert.deepEqual(alternates.filter(t => attr(t, "hreflang") === key).map(t => attr(t, "href")), [value], path + " hreflang " + key);
    }
  }
  assert.ok(title(en) && title(de) && title(en) !== title(de), route + " localized title");
  process.stdout.write("PASS bilingual metadata: " + route + "\n");
}
for (const path of excluded) assert.match(robots(page(path)), /noindex/, path + " exclusion");
process.stdout.write("PASS 24 sitemap URLs, robots.txt, 8 bilingual documents and 21 excluded pages.\n");
