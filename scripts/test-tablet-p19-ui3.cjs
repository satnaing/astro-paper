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

async function verifyCompactRail(page, selector, width, tag) {
  const rail = page.locator("#oc-site-rail");
  await rail.waitFor();
  const metrics = await page.evaluate(selector => {
    const rail = document.querySelector("#oc-site-rail");
    const bounds = rail.getBoundingClientRect();
    const visible = el => el.getClientRects().length > 0;
    const buttons = [...rail.querySelectorAll("a, button")].filter(visible);
    const overflow = buttons.flatMap(button => {
      const box = button.getBoundingClientRect();
      return [...button.querySelectorAll("img, svg, span")]
        .filter(visible)
        .filter(child => {
          const b = child.getBoundingClientRect();
          return b.left < box.left - 0.5 || b.right > box.right + 0.5;
        })
        .map(child => child.outerHTML.slice(0, 150));
    });
    const content = [...document.querySelectorAll(selector)].filter(visible);
    return {
      width: bounds.width,
      gap: bounds.left - Math.max(...content.map(el => el.getBoundingClientRect().right)),
      count: content.length,
      overflow,
      waTextVisible: visible(rail.querySelector("[data-oc-wa] span")),
      askNamed: !!rail.querySelector("[data-oc-ask]").getAttribute("aria-label"),
    };
  }, selector);
  assert.ok(metrics.count > 0, tag + " content boxes missing");
  assert.ok(metrics.width <= (width < 900 ? 24 : 26) + 0.5, tag + " rail too wide");
  assert.ok(metrics.gap >= 1, tag + " rail overlaps content: " + JSON.stringify(metrics));
  assert.deepEqual(metrics.overflow, [], tag + " rail icon or label overflows");
  assert.equal(metrics.waTextVisible, false, tag + " WhatsApp label visible");
  assert.equal(metrics.askNamed, true, tag + " Ask accessible name missing");
  process.stdout.write(tag + " rail width " + metrics.width + "px; clearance " + metrics.gap + "px\n");
}

async function verifyGalleryCards(page, tag) {
  const apple = page.locator('[data-brand-section="Apple"] [data-shelf][data-track="refurbished"]');
  await apple.locator("[data-card]:visible").first().waitFor();
  const result = await apple.locator("[data-card]:visible").evaluateAll(cards => {
    const rows = new Map();
    const capacityLabels = [];
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      const key = Math.round(rect.top);
      const values = rows.get(key) || [];
      values.push(rect.height);
      rows.set(key, values);
      const label = card.querySelector("[data-price-label]");
      if (label && !label.hidden && /\b(?:GB|TB)\b/i.test(label.textContent)) {
        capacityLabels.push(label.textContent.trim());
      }
    }
    return { rows: [...rows.values()], capacityLabels, cards: cards.length };
  });
  assert.ok(result.cards >= 2, tag + " Apple refurbished shelf did not load");
  assert.deepEqual(result.capacityLabels, [], tag + " card capacity still visible");
  for (const row of result.rows) {
    assert.ok(Math.max(...row) - Math.min(...row) <= 1, tag + " unequal card heights: " + row.join(", "));
  }
  process.stdout.write(tag + " Apple refurbished cards: " + result.cards + " aligned; no capacity in condition labels\n");
  await apple.locator("[data-card]:visible").first().scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(output, tag + "-apple-refurbished.png") });
}

async function verifyRouteChoices(page, tag, width) {
  const root = page.locator("[data-tablet-journey]");
  const next = root.locator('[data-act="next"]');
  const back = root.locator('[data-act="back"]');
  const cards = root.locator('button.tj-route-card[data-act="journey"]');
  const routes = [
    ["explore", ["student", "professional", "creator", "enthusiast", "other"]],
    ["new", ["under13", "teen", "young", "adult"]],
    ["upgrade", ["upgrade-performance", "upgrade-battery", "upgrade-storage", "upgrade-support", "upgrade-form", "upgrade-other"]],
  ];
  assert.equal(await cards.count(), 3, tag + " three route cards");
  assert.ok(await next.isDisabled(), tag + " must select a route");
  const geometry = await cards.evaluateAll(nodes => nodes.map(node => {
    const r = node.getBoundingClientRect();
    return { top: r.top, width: r.width, height: r.height, left: r.left, right: r.right };
  }));
  if (width > 1000) {
    assert.ok(geometry.every(r => Math.abs(r.top - geometry[0].top) < 1), tag + " routes must be in one row");
    assert.ok(geometry.every(r => Math.abs(r.height - geometry[0].height) < 1), tag + " equal route card heights");
  } else {
    assert.ok(geometry[0].top < geometry[1].top && geometry[1].top < geometry[2].top, tag + " stacked mobile routes");
  }
  assert.ok(geometry.every(r => r.left >= 0 && r.right <= width), tag + " route cards within viewport");
  for (const [id, expected] of routes) {
    const card = root.locator('button.tj-route-card[data-value="' + id + '"]');
    await card.click();
    assert.equal(await card.getAttribute("aria-pressed"), "true");
    assert.equal(await root.locator('[data-act="journey"][aria-pressed="true"]').count(), 1);
    assert.ok(await next.isEnabled());
    await checkContrast(root.locator(".tj-route-title, .tj-route-copy, .tj-route-cta"), tag + " route " + id);
    await next.click();
    const profiles = root.locator('[data-act="profile"]');
    assert.deepEqual(await profiles.evaluateAll(nodes => nodes.map(n => n.dataset.value)), expected, tag + " " + id + " profile choices");
    assert.ok(await next.isDisabled(), tag + " new route must not inherit a profile");
    await profiles.first().click();
    assert.ok(await next.isEnabled());
    await next.click();
    await root.locator('[data-act="priority"]').first().click();
    await back.click();
    assert.equal(await profiles.first().getAttribute("aria-pressed"), "true", tag + " profile retained on back");
    await back.click();
    assert.equal(await card.getAttribute("aria-pressed"), "true", tag + " route retained on back");
  }
  await root.locator('button.tj-route-card[data-value="explore"]').click();
  await next.click();
  assert.ok(await next.isDisabled(), tag + " switching route clears previous profile");
  await back.click();
  process.stdout.write(tag + " all three independent routes and route-specific profiles verified\n");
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
      await verifyGalleryCards(page, tag);
      await verifyCompactRail(page, "[data-tablet-gallery] .pg-card[data-card]", width, tag + " gallery");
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
      await verifyCompactRail(page, "[data-tablet-journey] .flow-crumbs", width, tag + " comparison");
      const next = journey.locator('[data-act="next"]');
      await verifyStep(page, 1, tag);
      await verifyRouteChoices(page, tag, width);
      await journey.locator('[data-act="journey"][data-value="explore"]').click();
      await next.click();
      await verifyStep(page, 2, tag);
      await journey.locator('[data-act="profile"]').first().click();
      await next.click();
      await verifyStep(page, 3, tag);
      const detail = value => journey.locator('[data-act="priority-detail"][data-value="' + value + '"]');
      const price = journey.locator('[data-act="priority"][data-value="price"]');
      const battery = journey.locator('[data-act="priority"][data-value="battery"]');
      assert.equal(await journey.locator("[data-priority-group]").count(), 0);
      await price.click();
      assert.equal(await journey.locator('[data-priority-group="price"] button').count(), 3);
      await detail("price:lowest-price").click();
      await detail("price:balanced-value").click();
      assert.equal(await detail("price:lowest-price").getAttribute("aria-pressed"), "false");
      assert.equal(await detail("price:balanced-value").getAttribute("aria-pressed"), "true");
      await battery.click();
      await detail("battery:everyday-battery").click();
      await detail("battery:fast-charging").click();
      assert.equal(await journey.locator('[data-priority-group="battery"] [aria-pressed="true"]').count(), 2);
      await battery.click();
      assert.equal(await journey.locator('[data-priority-group="battery"]').count(), 0);
      await battery.click();
      assert.equal(await journey.locator('[data-priority-group="battery"] [aria-pressed="true"]').count(), 0);
      await detail("battery:fast-charging").click();
      await checkContrast(journey.locator("[data-priority-group] button"), tag + " priority refinements");
      await next.click();
      await verifyStep(page, 4, tag);
      await journey.locator('[data-act="back"]').click();
      assert.equal(await detail("price:balanced-value").getAttribute("aria-pressed"), "true");
      assert.equal(await detail("battery:fast-charging").getAttribute("aria-pressed"), "true");
      await page.screenshot({ path: path.join(output, tag + "-step-3-refinements.png") });
      await next.click();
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
      const priceFocus = journey.locator('[data-priority-detail-summary="price"]');
      const batteryFocus = journey.locator('[data-priority-detail-summary="battery"]');
      assert.ok(await priceFocus.isVisible());
      assert.ok(await batteryFocus.isVisible());
      assert.match(await priceFocus.innerText(), lang === "de" ? /Ausgewogenes Preis-Leistungs-Verhältnis/ : /Balanced value/);
      assert.match(await batteryFocus.innerText(), lang === "de" ? /Schnelleres Laden/ : /Faster charging/);
      assert.doesNotMatch(await batteryFocus.innerText(), lang === "de" ? /Akkulaufzeit im Alltag/ : /Everyday battery life/);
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
