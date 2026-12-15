const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const base = "http://127.0.0.1:4173";
const output = process.env.TABLET_AUDIT_DIR || "tablet-audit";
fs.mkdirSync(output, { recursive: true });

async function setTheme(page, theme) {
  await page.evaluate(theme => {
    const html = document.documentElement;
    html.classList.toggle("dark", theme === "dark");
    html.setAttribute("data-theme", theme);
    html.removeAttribute("data-onocra-appearance");
  }, theme);
}

async function checkContrast(locator, title) {
  const results = await locator.evaluateAll(nodes => {
    const parse = value => {
      const args = value.match(/[\d.]+/g)?.map(Number);
      return args?.length >= 3
        ? [args[0], args[1], args[2], args[3] ?? 1]
        : [255, 255, 255, 0];
    };
    const over = (fg, bg) =>
      fg.slice(0, 3).map((v, i) => v * fg[3] + bg[i] * (1 - fg[3]));
    const light = rgb =>
      rgb
        .map(c => {
          c /= 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        })
        .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
    return nodes
      .filter(node => node.getClientRects().length && node.textContent.trim())
      .map(node => {
        const stack = [];
        for (let el = node; el; el = el.parentElement) {
          const bg = parse(getComputedStyle(el).backgroundColor);
          stack.push(bg);
          if (bg[3] === 1) break;
        }
        const bg = stack.reverse().reduce((acc, layer) => over(layer, acc), [
          255, 255, 255,
        ]);
        const fg = over(parse(getComputedStyle(node).color), bg);
        const a = light(fg);
        const b = light(bg);
        return {
          text: node.textContent.trim().slice(0, 80),
          ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
        };
      });
  });
  assert.ok(results.length, title + ": no visible text found");
  const failures = results.filter(result => result.ratio < 4.5);
  assert.deepEqual(failures, [], title + ": contrast below 4.5:1");
  process.stdout.write(title + ": " + results.length + " readable samples\n");
}

async function verifyStep(page, expected, tag) {
  const root = page.locator("[data-tablet-journey]");
  const progress = root.locator(".flow-crumbs");
  assert.equal(await progress.locator("li").count(), 5);
  assert.equal(
    await progress.locator("li[aria-current=step]").count(),
    1
  );
  assert.match(
    await progress.locator("li[aria-current=step]").innerText(),
    new RegExp("^0" + expected)
  );
  assert.equal(await progress.locator("li.done").count(), expected - 1);
  assert.equal(
    await root.locator("[role=progressbar]").getAttribute("aria-valuenow"),
    String(expected)
  );
  await checkContrast(
    root.locator(
      ".flow-crumbs li, #flow-heading, [data-body] h2:visible, [data-body] h3:visible, [data-body] p:visible, .flow-nav button:visible"
    ),
    tag + " step " + expected
  );
  await page.screenshot({ path: path.join(output, tag + "-step-" + expected + ".png") });
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const [lang, theme, width] of [
      ["en", "light", 1440],
      ["en", "dark", 390],
      ["de", "dark", 1440],
      ["de", "light", 390],
    ]) {
      const tag = lang + "-" + theme + "-" + width;
      const context = await browser.newContext({
        viewport: { width, height: 900 },
      });
      await context.addInitScript(lang => {
        localStorage.setItem("onocra.site.language.v1", lang);
      }, lang);
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      const galleryPath = lang === "de" ? "/de/tablets/gallery/" : "/tablets/gallery/";
      await page.goto(base + galleryPath + "?lang=" + lang);
      await page.locator("[data-tablet-gallery]").waitFor();
      await setTheme(page, theme);
      const gallery = page.locator("[data-tablet-gallery]");
      const card = gallery.locator("[data-card]:visible").first();
      await card.locator("details[data-spec-box] > summary").click();
      const reader = gallery.locator(".pg-reader-dialog[open]");
      await reader.waitFor();
      const section = reader.locator(".cts-preview-section > summary").first();
      if (await section.count()) await section.click();
      await checkContrast(
        reader.locator("h2:visible, summary:visible, dt:visible, dd:visible, p:visible"),
        tag + " Gallery specifications"
      );
      await page.screenshot({ path: path.join(output, tag + "-gallery-specs.png") });
      await reader.locator(".pg-reader-close-x").click();
      await gallery.locator(".pg-policy-capsule > summary").first().click();
      await reader.waitFor();
      await checkContrast(reader.locator("h2:visible, p:visible"), tag + " policy");
      await page.screenshot({ path: path.join(output, tag + "-policy.png") });
      await reader.locator(".pg-reader-close-x").click();
      await page.goto(base + "/tablets/reviews/?lang=" + lang);
      const journey = page.locator("[data-tablet-journey]");
      await journey.locator('[data-act="journey"]').first().waitFor();
      await setTheme(page, theme);
      const next = journey.locator('[data-act="next"]');
      await verifyStep(page, 1, tag);
      await journey.locator('[data-act="journey"][data-value="explore"]').click();
      await next.click();
      await verifyStep(page, 2, tag);
      await journey.locator('[data-act="profile"]').first().click();
      await next.click();
      await verifyStep(page, 3, tag);
      await journey.locator('[data-act="priority"]').first().click();
      await next.click();
      await verifyStep(page, 4, tag);
      const model = journey.locator("details.tj-card").first();
      await model.locator(":scope > summary").click();
      await model.locator('[data-act="spec"]').click();
      const modal = journey.locator(".tj-spec-dialog[open]");
      await modal.waitFor();
      const group = modal.locator(".tj-specs summary").first();
      if (await group.count()) await group.click();
      await checkContrast(
        modal.locator("h2:visible, summary:visible, dt:visible, dd:visible"),
        tag + " comparison specifications"
      );
      await page.screenshot({ path: path.join(output, tag + "-comparison-specs.png") });
      await page.keyboard.press("Escape");
      await modal.waitFor({ state: "hidden" });
      await model.locator('[data-act="primary"]').click();
      await journey.locator('[data-act="alternative"]:not([disabled])').first().click();
      await next.click();
      await verifyStep(page, 5, tag);
      await journey.locator('[data-act="back"]').click();
      await verifyStep(page, 4, tag);
      assert.deepEqual(errors, [], tag + " page errors");
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => {
  process.stderr.write(error.stack + "\n");
  process.exitCode = 1;
});
