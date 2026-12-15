const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    const base = "http://127.0.0.1:4173";
    await page.goto(base + "/tablets/gallery/preview/", {
      waitUntil: "domcontentloaded",
    });
    await page.locator("[data-card]").first().waitFor({ state: "attached" });
    assert.equal(await page.locator("[data-card]").count(), 62);
    for (const [brand, count] of Object.entries({
      Apple: 18,
      Samsung: 21,
      Lenovo: 11,
      Amazon: 12,
    }))
      assert.equal(
        await page.locator(`[data-card][data-brand="${brand}"]`).count(),
        count
      );
    const card = page.locator('[data-card][data-model="tablet-tab-s12-ultra"]');
    for (const [market, symbol] of [
      ["US", "$"],
      ["UK", "£"],
      ["DE", "€"],
    ]) {
      await page.locator("[data-region]").selectOption(market);
      await page.waitForFunction(
        ({ market, symbol }) => {
          const c = document.querySelector(
            '[data-card][data-model="tablet-tab-s12-ultra"]'
          );
          return (
            !c.querySelector(`[data-market="${market}"]`).hidden &&
            c.querySelector("[data-price-display]").textContent.includes(symbol)
          );
        },
        { market, symbol }
      );
      const ref = card.locator(`[data-storage-market="${market}"]`);
      const chosen = await ref.locator("option").last().getAttribute("value");
      await ref.evaluate((el, value) => {
        el.value = value;
        el.dispatchEvent(new Event("change", { bubbles: true }));
      }, chosen);
      await page.waitForFunction(
        ({ chosen, market }) => {
          const c = document.querySelector(
            '[data-card][data-model="tablet-tab-s12-ultra"]'
          );
          const r = c.querySelector(
            `[data-market="${market}"] [data-row-id="${chosen}"]`
          );
          return (
            !r.hidden &&
            c.querySelector("[data-price-display]").textContent ===
              r.dataset.cash
          );
        },
        { chosen, market }
      );
    }
    const href = await card.locator("[data-compare]").getAttribute("href");
    assert.ok(href.includes("region=DE") && href.includes("reference="));
    await page.goto(base + href, { waitUntil: "domcontentloaded" });
    assert.equal(
      await page.locator('[data-model="0"]').inputValue(),
      "tablet-tab-s12-ultra"
    );
    assert.equal(await page.locator("[data-region]").inputValue(), "DE");
    await page
      .locator('[data-model="1"]')
      .selectOption("tablet-lenovo-idea-tab");
    assert.ok((await page.locator("[data-body]").innerText()).includes("€"));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base + "/tablets/gallery/preview/?region=UK", {
      waitUntil: "domcontentloaded",
    });
    assert.equal(await page.locator("[data-card]").count(), 62);
    process.stdout.write(
      "PASS desktop, four brand counts, three currencies, reference selection, comparison handoff and mobile page load\n"
    );
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch(e => {
  process.stderr.write(require("node:util").format(e) + "\n");
  process.exitCode = 1;
});
