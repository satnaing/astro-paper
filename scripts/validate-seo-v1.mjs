// SEO-V1.1: verify generated HTML and sitemap without network access.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";

const root = process.argv[2] || "dist";
const origin = "https://onocra.com";
const english = [
  "/", "/computers/", "/contact/", "/digital-parenting/",
  "/editorial/diagnosticsguides/", "/guides/", "/internet/", "/philosophy/",
  "/phones/", "/phones/articles/smartphone-holiday-buying-2026/",
  "/phones/gallery/", "/phones/methodology/", "/phones/reviews/",
  "/phones/reviews/generations/samsung-s26/",
  "/phones/reviews/models/samsung-galaxy-s26/",
  "/policies/", "/safety/", "/tablets/gallery/",
];
const bilingual = ["/", "/contact/", "/philosophy/", "/phones/", "/policies/", "/digital-parenting/", "/internet/", "/guides/"];
const excluded = [
  "/phones/apple/",
  "/tablets/reviews/",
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
for (const route of ["/computers/", "/safety/", "/phones/gallery/", "/tablets/gallery/"]) {
  const html = page("/de" + route);
  assert.match(robots(html), /noindex/, route + " German fallback");
  assert.deepEqual(links(html, "canonical").map(t => attr(t, "href")), [origin + route]);
  assert.equal(links(html, "alternate").filter(t => attr(t, "hreflang")).length, 0);
}
for (const path of excluded) assert.match(robots(page(path)), /noindex/, path + " exclusion");
// Check permanent redirect rules and real destination anchors.
const redirectRules = read("_redirects").split(/\r?\n/).filter(Boolean);
const legacy = [
  ["/about", "/philosophy/"],
  ["/de/about", "/de/philosophy/"],
  ["/privacy", "/policies/#privacy"],
  ["/de/privacy", "/de/policies/#privacy"],
  ["/terms", "/policies/#terms"],
  ["/de/terms", "/de/policies/#terms"],
  ["/phones/reviews/methodology", "/phones/methodology/"],
  ["/de/phones/reviews/methodology", "/de/phones/methodology/"],
];
for (const [from, to] of legacy) {
  for (const source of [from, from + "/"]) {
    assert.ok(redirectRules.includes(source + " " + to + " 301"), source + " redirect");
  }
  const [path, anchor] = to.split("#");
  const html = page(path);
  if (anchor) assert.ok(tags(html, "section").some(t => attr(t, "id") === anchor), to + " destination anchor");
}
for (const prefix of ["", "/de"]) {
  const hub = page(prefix + "/phones/");
  const gallery = page(prefix + "/phones/gallery/");
  const hrefs = html => tags(html, "a").map(t => attr(t, "href"));
  assert.ok(hrefs(hub).includes(prefix + "/phones/methodology/"), prefix + " methodology link");
  // Galleries intentionally use the approved compact three-link footer.
  assert.ok(hrefs(gallery).includes(prefix + "/policies/"), prefix + " gallery consolidated policy link");
  // The comparison journey uses the expanded footer with individual anchors.
  const review = page(prefix + "/phones/reviews/");
  for (const anchor of ["privacy", "terms"]) {
    assert.ok(hrefs(review).includes(prefix + "/policies/#" + anchor), prefix + " review footer " + anchor);
    for (const html of [gallery, review]) {
      assert.ok(!hrefs(html).includes(prefix + "/" + anchor + "/"), prefix + " obsolete " + anchor + " link");
    }
  }
  assert.match(robots(page(prefix + "/phones/apple/")), /noindex/);
}
// Exercise the actual inline language startup code from the built page.
for (const route of bilingual) {
  for (const [prefix, lang, saved] of [["", "en", "de"], ["/de", "de", "en"]]) {
    const path = prefix + route;
    const html = page(path);
    // Locate the executable startup fragment independently of Prettier's whitespace and quote style.
    const start = html.search(/\bconst\s+KEY\s*=\s*(['"])onocra\.site\.language\.v1\1\s*;/);
    assert.ok(start >= 0, path + " language startup script");
    const end = html.slice(start).search(/\bwindow\.onocraSiteLanguage\s*=\s*active\s*;/);
    assert.ok(end > 0, path + " language startup assignment");
    const startup = html.slice(start, start + end);
    let stored = saved;
    const redirects = [];
    const result = runInNewContext("(() => {" + startup + "\nreturn active;})()", {
      URL,
      location: { href: origin + path + "#terms", replace: value => redirects.push(value) },
      localStorage: { getItem: () => stored, setItem: (_key, value) => { stored = value; } },
    });
    assert.equal(result, lang, path + " explicit route language");
    assert.equal(stored, lang, path + " saved language");
    assert.deepEqual(redirects, [], path + " must not redirect to stored preference");
  }
}
process.stdout.write("PASS native EN/DE routes override conflicting saved language preferences.\n");
process.stdout.write("PASS 26 sitemap URLs, 16 bilingual documents, 23 noindex pages and 16 redirect rules; repaired links verified.\n");

// C03-B2: native German homepage must render key editorial content
// without JavaScript and be included in the approved sitemap.
const homeEn = page("/");
const homeDe = page("/de/");
assert.match(title(homeEn), /Practical Technology Help/);
assert.match(title(homeDe), /Praktische Technikhilfe/);
assert.match(homeDe, /Unser Versprechen/);
assert.match(homeDe, /Praktische Technikhilfe für ältere Menschen/);
assert.match(homeDe, /Technik entdecken/);
assert.match(homeDe, /data-home-language="de"/);
assert.doesNotMatch(robots(homeDe), /noindex/);
assert.ok(actual.includes(origin + "/de/"));
process.stdout.write("PASS C03-B2 German homepage: localized initial content and indexability.\n");
