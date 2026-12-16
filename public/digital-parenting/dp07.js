/* DP09 V1: page-only interaction. Only an explicitly saved calendar date is stored locally; no tracking. */
(() => {
  const root = document.querySelector("[data-digital-parenting]");
  if (!root || root.dataset.dpReady) return;
  root.dataset.dpReady = "yes";
  const abort = new AbortController();
  const on = (target, event, listener) =>
    target?.addEventListener(event, listener, { signal: abort.signal });
  const one = s => root.querySelector(s);
  const all = s => [...root.querySelectorAll(s)];
  const dlg = one("[data-dp-dialog]");
  const body = one("[data-dp-dialog-content]");
  const title = one("[data-dp-dialog-title]");
  let active = null;
  const support = dlg && typeof dlg.showModal === "function";
  function restore(focus = true) {
    if (!active) return;
    const { details, content, origin } = active;
    active = null;
    details.appendChild(content);
    details.open = false;
    if (focus) {
      if (origin.trigger?.isConnected)
        origin.trigger.focus({ preventScroll: true });
      const position = () =>
        window.scrollTo({ left: origin.x, top: origin.y, behavior: "instant" });
      position();
      requestAnimationFrame(() => {
        if (!active) position();
      });
    }
  }
  function close(focus = true) {
    if (dlg?.open) dlg.close();
    restore(focus);
  }
  function openReading(details, trigger, target, inheritedOrigin) {
    const summary = details?.querySelector(":scope > summary");
    const content = details?.querySelector(":scope > .dp-reading-content");
    if (!support || !summary || !content) return false;
    const origin = inheritedOrigin ||
      active?.origin || {
        trigger: trigger || summary,
        x: window.scrollX,
        y: window.scrollY,
      };
    if (active) close(false);
    title.textContent = details.dataset.dpTitle || summary.textContent.trim();
    active = { details, content, origin };
    root.querySelectorAll("video").forEach(video => video.pause());
    details.open = true;
    body.replaceChildren(content);
    dlg.showModal();
    body.scrollTop = 0;
    if (target && target !== details)
      requestAnimationFrame(() => {
        if (dlg.open && body.contains(target))
          target.scrollIntoView({ block: "start", behavior: "instant" });
      });
    one("[data-dp-close]")?.focus({ preventScroll: true });
    return true;
  }
  all("[data-dp-close]").forEach(b => on(b, "click", () => close()));
  on(dlg, "close", () => {
    if (!dlg.open) restore();
  });
  on(dlg, "click", e => {
    if (e.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      close();
  });
  const query = one("[data-dp-query]");
  const age = one("[data-dp-age]");
  const reset = one("[data-dp-reset]");
  const searchSubmit = one("[data-dp-search-submit]");
  const topics = all("[data-dp-topic]");
  const questions = all("[data-dp-question]");
  const domains = all("[data-dp-domain-card]");
  const status = one("[data-dp-matches]");
  let chosen = null;
  const norm = s =>
    String(s || "")
      .normalize("NFKD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase();
  function filterQuestions() {
    const words = norm(query.value).trim().split(/\s+/).filter(Boolean);
    const ids = chosen?.dataset.questionIds.split(" ");
    const filtering = Boolean(words.length || age.value || ids);
    let count = 0;
    for (const q of questions) {
      const hay = norm(q.textContent + " " + q.dataset.aliases);
      const match =
        (!ids || ids.includes(q.dataset.questionId)) &&
        (!age.value || q.dataset.ages.split(" ").includes(age.value)) &&
        words.every(w => hay.includes(w));
      q.hidden = !match;
      if (match) count++;
    }
    for (const d of domains) {
      const matches = Array.from(d.querySelectorAll("[data-dp-question]")).filter(
        q => !q.hidden
      ).length;
      d.hidden = matches === 0;
      const domainCount = d.querySelector("[data-dp-domain-count]");
      if (domainCount)
        domainCount.textContent = matches + " " + domainCount.dataset.label;
      const more = d.querySelector("[data-dp-more]");
      if (more) {
        const has = Array.from(
          more.querySelectorAll("[data-dp-question]")
        ).some(q => !q.hidden);
        more.hidden = !has;
        if (filtering) more.open = has;
        else more.open = false;
      }
    }
    topics.forEach(b => b.setAttribute("aria-pressed", String(b === chosen)));
    status.textContent = count + " " + status.dataset.label;
  }
  for (const element of [query, age, reset, searchSubmit, ...topics])
    if (element) element.disabled = false;
  on(one("[data-dp-knowledge-form]"), "submit", e => {
    e.preventDefault();
    filterQuestions();
  });
  function resetFilters() {
    query.value = "";
    age.value = "";
    chosen = null;
    filterQuestions();
  }
  on(query, "input", filterQuestions);
  on(age, "change", filterQuestions);
  on(reset, "click", resetFilters);
  for (const b of topics)
    on(b, "click", () => {
      chosen = chosen === b ? null : b;
      filterQuestions();
    });
  const region = one("[data-dp-region]");
  const policy = one("[data-dp-policy-filter]");
  function filterPolicies() {
    for (const panel of all("[data-dp-region-panel]")) {
      panel.hidden =
        !!region.value && panel.dataset.dpRegionPanel !== region.value;
      for (const article of panel.querySelectorAll("[data-policy-domain]"))
        article.hidden =
          !!policy.value && article.dataset.policyDomain !== policy.value;
      for (const group of panel.querySelectorAll(".dp-policy-group"))
        group.hidden = !Array.from(
          group.querySelectorAll("[data-policy-domain]")
        ).some(a => !a.hidden);
    }
  }
  on(region, "change", filterPolicies);
  on(policy, "change", filterPolicies);
  const motion = one("[data-dp-motion-theme]");
  const panels = all("[data-dp-motion-panel]");
  const pause = el =>
    el.querySelectorAll("video").forEach(v => {
      v.pause();
    });
  function filterMotion() {
    for (const p of panels) {
      p.hidden = p.dataset.dpMotionPanel !== motion.value;
      if (p.hidden) pause(p);
    }
  }
  on(motion, "change", filterMotion);
  if (motion) filterMotion();
  for (const select of all("[data-dp-film-select]")) {
    const films = Array.from(
      select.closest(".dp-film-list").querySelectorAll("[data-dp-film]")
    );
    const change = () =>
      films.forEach(f => {
        f.hidden = f.dataset.dpFilm !== select.value;
        if (f.hidden) pause(f);
      });
    on(select, "change", change);
    change();
  }
  function getTarget(hash) {
    try {
      return document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      return null;
    }
  }
  function reveal(target, trigger, requestedDomain) {
    if (!target || !root.contains(target)) return false;
    const inheritedOrigin = active?.origin;
    if (active) close(false);
    if (
      target.closest("[data-dp-question]")?.hidden ||
      target.closest("[data-dp-domain-card]")?.hidden
    )
      resetFilters();
    if (target.closest("[data-policy-id]")) {
      const record = target.closest("[data-policy-id]");
      region.value = record.closest(
        "[data-dp-region-panel]"
      ).dataset.dpRegionPanel;
      policy.value = "";
      filterPolicies();
    } else if (
      target.id === "regional-policies" ||
      target.closest("[data-dp-region-panel]")
    ) {
      region.value =
        target.closest("[data-dp-region-panel]")?.dataset.dpRegionPanel || "";
      policy.value = requestedDomain || "";
      filterPolicies();
    }
    for (
      let el = target.parentElement;
      el && el !== root;
      el = el.parentElement
    )
      if (el.tagName === "DETAILS") el.open = true;
    const domainReading = target.closest("[data-dp-domain-reading]");
    const question = target.closest("[data-dp-question]");
    if (domainReading && question) {
      question.open = true;
      if (openReading(domainReading, trigger, target, inheritedOrigin))
        return true;
    }
    const reading = target.closest("details[data-dp-reading]");
    if (reading && openReading(reading, trigger, target, inheritedOrigin))
      return true;
    if (target.tagName === "DETAILS") target.open = true;
    target.scrollIntoView({ block: "start" });
    return true;
  }
  on(root, "click", e => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.ctrlKey ||
      e.shiftKey ||
      e.metaKey ||
      e.altKey
    )
      return;
    const summary = e.target.closest("summary");
    // Keep question answers inline within the open domain dialog.
    if (
      summary &&
      active?.details.matches("[data-dp-domain-reading]") &&
      body.contains(summary)
    )
      return;
    if (
      summary?.parentElement?.matches("details[data-dp-reading]") &&
      openReading(summary.parentElement, summary)
    ) {
      e.preventDefault();
      return;
    }
    const link = e.target.closest("a");
    if (!link) return;
    if (link.dataset.dpLocale && location.hash) {
      const next = new URL(link.href);
      next.hash = location.hash;
      link.href = next.href;
      return;
    }
    const hash = link.getAttribute("href");
    if (!hash?.startsWith("#")) return;
    const target = getTarget(hash);
    if (!target || !root.contains(target)) return;
    if (reveal(target, link, link.dataset.dpPolicyDomain)) {
      e.preventDefault();
      history.replaceState(null, "", hash);
    }
  });
  on(window, "hashchange", () => {
    if (location.hash) reveal(getTarget(location.hash));
  });
  if (location.hash)
    requestAnimationFrame(() => reveal(getTarget(location.hash)));
  // Fixed header, with a measured spacer; no dependency on sticky ancestor overflow.
  const header = one(".dp-header");
  const updateHeader = () => {
    if (!header) return;
    const box = root.getBoundingClientRect(),
      style = getComputedStyle(root);
    const left = box.left + parseFloat(style.paddingLeft),
      width =
        box.width -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight);
    const set = (key, value) => {
      const px = Math.round(value) + "px";
      if (root.style.getPropertyValue(key) !== px)
        root.style.setProperty(key, px);
    };
    set("--dp-header-left", left);
    set("--dp-header-width", width);
    root.dataset.dpFixed = "yes";
    set("--header-height", Math.ceil(header.getBoundingClientRect().height));
  };
  const headerObserver =
    typeof ResizeObserver === "function" && header
      ? new ResizeObserver(updateHeader)
      : null;
  if (headerObserver) {
    headerObserver.observe(header);
    headerObserver.observe(root);
  }
  updateHeader();
  on(window, "resize", updateHeader);
  // Dated research directory. Keep source content accessible with JS disabled.
  const archive = one("[data-dp-archive]");
  if (archive) {
    const category = archive.querySelector("[data-dp-source-category-filter]");
    const kind = archive.querySelector("[data-dp-source-kind-filter]");
    const order = archive.querySelector("[data-dp-source-order]");
    const dated = archive.querySelector("[data-dp-source-dated]");
    const search = archive.querySelector("[data-dp-source-search]");
    const count = archive.querySelector("[data-dp-source-count]");
    const groups = [...archive.querySelectorAll("[data-dp-source-category]")];
    const apply = () => {
      let visible = 0;
      for (const g of groups) {
        const list = g.querySelector("ul"),
          rows = [...list.querySelectorAll(":scope > li")];
        rows.sort((a, b) => {
          const ad = a.dataset.date,
            bd = b.dataset.date;
          if (!ad || !bd) {
            if (ad !== bd) return ad ? -1 : 1;
          }
          const diff =
            order.value === "oldest"
              ? ad.localeCompare(bd)
              : bd.localeCompare(ad);
          return diff || a.dataset.title.localeCompare(b.dataset.title);
        });
        let n = 0;
        for (const row of rows) {
          row.hidden = Boolean(
            (category.value && category.value !== g.dataset.dpSourceCategory) ||
            (kind.value && kind.value !== row.dataset.kind) ||
            (dated.value === "dated" && !row.dataset.date) ||
            (dated.value === "undated" && row.dataset.date) ||
            !norm(row.textContent).includes(norm(search.value.trim()))
          );
          if (!row.hidden) {
            n++;
            visible++;
          }
          list.append(row);
        }
        g.hidden = n === 0;
        g.querySelector("[data-dp-category-count]").textContent = String(n);
      }
      count.textContent = visible + " " + count.dataset.label;
    };
    for (const el of [category, kind, order, dated, search]) {
      el.disabled = false;
      on(el, el === search ? "input" : "change", apply);
    }
    apply();
  }
  const headerSearch = one(".dp-header-search");
  on(headerSearch, "toggle", () => {
    if (headerSearch.open)
      one("#dp-site-search")?.focus({ preventScroll: true });
  });
  on(headerSearch, "keydown", event => {
    if (event.key === "Escape") {
      headerSearch.open = false;
      headerSearch.querySelector("summary")?.focus();
    }
  });
  on(root, "click", event => {
    if (headerSearch?.open && !headerSearch.contains(event.target))
      headerSearch.open = false;
  });

  // Play the ONOCRA promotional clip once, muted; educational films are user-started.
  const promo = one("[data-dp-promo-video]");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (promo && !reducedMotion && !navigator.connection?.saveData) {
    promo.muted = true;
    promo.play()?.catch(() => {}); // Browser autoplay policy can still require a visitor's Play gesture.
  }
  for (const video of all("video"))
    on(video, "play", () =>
      all("video").forEach(other => {
        if (other !== video && !other.paused) other.pause();
      })
    );

  // Page-local footer mark; text fallback also works if the asset cannot load.
  const footer = document.querySelector("[data-dp-footer]");
  const slot = footer?.querySelector(".dp-footer-signature-slot");
  const existingBrand = footer?.querySelector(
    ".dp-footer-shared .footer-brand"
  );
  if (slot && existingBrand) {
    existingBrand.append(slot);
    footer.dataset.dpMarkAttached = "yes";
  }
  const signature = footer?.querySelector("[data-dp-signature-img]");
  const letter = footer?.querySelector("[data-dp-signature-letter]");
  if (signature && letter) {
    const fallback = () => {
      signature.hidden = true;
      letter.hidden = false;
    };
    on(signature, "error", fallback);
    if (signature.complete && signature.naturalWidth === 0) fallback();
  }

  // Review dates come from DP03/DP04, not invented event announcements.
  const calendar = one("[data-dp-calendar]");
  if (calendar) {
    const german = root.dataset.dpLang === "de";
    const tr = (en, de) => (german ? de : en);
    const locale = german ? "de-DE" : "en-GB";
    const storageKey = "onocra:dp:family-check-in:v1";
    const reviewEntries = [
      ...calendar.querySelectorAll("[data-dp-review-date]"),
    ].map(row => ({
      date: row.dataset.dpReviewDate,
      title: tr("ONOCRA editorial review", "ONOCRA redaktionelle Prüfung"),
      description:
        row.dataset.policyCount +
        " " +
        tr("policy records", "Regeleinträge") +
        " · " +
        row.dataset.questionCount +
        " " +
        tr("guides", "Ratgeber"),
    }));
    const validDate = value =>
      /^\d{4}-\d{2}-\d{2}$/.test(value || "") &&
      !Number.isNaN(Date.parse(value + "T00:00:00Z")) &&
      new Date(value + "T00:00:00Z").toISOString().slice(0, 10) === value;
    const dateKey = (year, month, day) =>
      String(year).padStart(4, "0") +
      "-" +
      String(month + 1).padStart(2, "0") +
      "-" +
      String(day).padStart(2, "0");
    const current = new Date();
    const today = dateKey(
      current.getFullYear(),
      current.getMonth(),
      current.getDate()
    );
    let saved = "";
    try {
      const value = localStorage.getItem(storageKey);
      if (validDate(value) && value >= "1900-01-01" && value <= "2100-12-31")
        saved = value;
    } catch {}
    const field = calendar.querySelector("[data-dp-family-date]");
    const save = calendar.querySelector("[data-dp-family-save]");
    const download = calendar.querySelector("[data-dp-family-download]");
    const clear = calendar.querySelector("[data-dp-family-clear]");
    const reviewDownload = calendar.querySelector("[data-dp-reviews-download]");
    const status = calendar.querySelector("[data-dp-calendar-status]");
    const monthBox = calendar.querySelector("[data-dp-calendar-month]");
    const days = calendar.querySelector("[data-dp-cal-days]");
    const monthTitle = calendar.querySelector("[data-dp-cal-title]");
    const previous = calendar.querySelector("[data-dp-cal-prev]");
    const next = calendar.querySelector("[data-dp-cal-next]");
    const byDate = new Map(
      reviewEntries.filter(e => validDate(e.date)).map(e => [e.date, e])
    );
    const firstDate = saved || today;
    let year = Number(firstDate.slice(0, 4)),
      month = Number(firstDate.slice(5, 7)) - 1;
    const announce = (en, de) => {
      status.textContent = tr(en, de);
    };
    function controls() {
      field.disabled = false;
      save.disabled = !validDate(field.value);
      download.disabled = !validDate(field.value);
      clear.disabled = !saved;
      reviewDownload.disabled = byDate.size === 0;
    }
    function draw() {
      const first = new Date(Date.UTC(year, month, 1));
      monthTitle.textContent = new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(first);
      days.replaceChildren();
      for (let day = 0; day < 7; day++) {
        const label = document.createElement("span");
        label.className = "dp-day-name";
        label.textContent = new Intl.DateTimeFormat(locale, {
          weekday: "short",
          timeZone: "UTC",
        }).format(new Date(Date.UTC(2024, 0, 1 + day)));
        days.append(label);
      }
      const empty = (first.getUTCDay() + 6) % 7;
      for (let i = 0; i < empty; i++) {
        const blank = document.createElement("span");
        blank.setAttribute("aria-hidden", "true");
        days.append(blank);
      }
      const end = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
      for (let day = 1; day <= end; day++) {
        const key = dateKey(year, month, day),
          el = document.createElement("span"),
          review = byDate.get(key);
        el.className = "dp-cal-day";
        el.textContent = String(day);
        let description = new Intl.DateTimeFormat(locale, {
          dateStyle: "long",
          timeZone: "UTC",
        }).format(new Date(key + "T00:00:00Z"));
        if (review) {
          el.classList.add("dp-cal-review");
          description += " — " + review.title + ": " + review.description;
        }
        if (key === saved) {
          el.classList.add("dp-cal-family");
          description +=
            " — " +
            tr("Saved family check-in", "Gespeichertes Familiengespräch");
        }
        if (key === today) el.classList.add("dp-cal-today");
        el.title = description;
        el.setAttribute("aria-label", description);
        days.append(el);
      }
      previous.disabled = year <= 1900 && month === 0;
      next.disabled = year >= 2100 && month === 11;
    }
    function shift(delta) {
      const date = new Date(Date.UTC(year, month + delta, 1));
      year = date.getUTCFullYear();
      month = date.getUTCMonth();
      draw();
    }
    const familyEvent = date => ({
      date,
      title: tr(
        "Family digital check-in — ONOCRA",
        "Digitales Familiengespräch — ONOCRA"
      ),
      description: tr(
        "Talk together about online experiences, safety, privacy and your family agreement. See ONOCRA Digital Parenting.",
        "Gemeinsam über Online-Erfahrungen, Sicherheit, Privatsphäre und Familienvereinbarung sprechen."
      ),
    });
    const escapeICS = value =>
      String(value || "")
        .replace(/\\/g, "\\\\")
        .replace(/\r?\n/g, "\\n")
        .replace(/;/g, "\\;")
        .replace(/,/g, "\\,");
    function foldICS(line) {
      const encoder = new TextEncoder();
      let result = "",
        part = "",
        bytes = 0;
      for (const char of line) {
        const size = encoder.encode(char).length;
        if (bytes + size > 75) {
          result += part + "\r\n";
          part = " ";
          bytes = 1;
        }
        part += char;
        bytes += size;
      }
      return result + part;
    }
    function exportICS(entries, fileName, prefix) {
      const stamp = new Date()
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");
      const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//ONOCRA.TECH//Digital Parenting//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
      ];
      for (const event of entries.filter(e => validDate(e.date))) {
        const nextDay = new Date(event.date + "T00:00:00Z");
        nextDay.setUTCDate(nextDay.getUTCDate() + 1);
        lines.push(
          "BEGIN:VEVENT",
          "UID:" + prefix + "-" + event.date + "@onocra.com",
          "DTSTAMP:" + stamp,
          "DTSTART;VALUE=DATE:" + event.date.replace(/-/g, ""),
          "DTEND;VALUE=DATE:" +
            nextDay.toISOString().slice(0, 10).replace(/-/g, ""),
          "SUMMARY:" + escapeICS(event.title),
          "DESCRIPTION:" + escapeICS(event.description),
          "URL:" +
            (german
              ? "https://onocra.com/de/digital-parenting/"
              : "https://onocra.com/digital-parenting/"),
          "END:VEVENT"
        );
      }
      lines.push("END:VCALENDAR");
      const url = URL.createObjectURL(
        new Blob([lines.map(foldICS).join("\r\n") + "\r\n"], {
          type: "text/calendar;charset=utf-8",
        })
      );
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = fileName;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    }
    field.min = "1900-01-01";
    field.max = "2100-12-31";
    field.value = saved;
    const inRange = value =>
      validDate(value) && value >= field.min && value <= field.max;
    function updateControls() {
      controls();
      save.disabled = download.disabled = !inRange(field.value);
    }
    on(field, "input", updateControls);
    on(previous, "click", () => shift(-1));
    on(next, "click", () => shift(1));
    on(save, "click", () => {
      if (!inRange(field.value)) return;
      try {
        localStorage.setItem(storageKey, field.value);
        saved = field.value;
        year = Number(saved.slice(0, 4));
        month = Number(saved.slice(5, 7)) - 1;
        draw();
        updateControls();
        announce(
          "Date saved on this device: " + saved,
          "Datum auf diesem Gerät gespeichert: " + saved
        );
      } catch {
        announce(
          "This browser could not save the date. You can still download it.",
          "Dieser Browser konnte das Datum nicht speichern. Sie können es trotzdem herunterladen."
        );
      }
    });
    on(download, "click", () => {
      if (inRange(field.value))
        exportICS(
          [familyEvent(field.value)],
          "onocra-family-check-in.ics",
          "family-check-in"
        );
    });
    on(clear, "click", () => {
      try {
        localStorage.removeItem(storageKey);
        saved = "";
        field.value = "";
        draw();
        updateControls();
        announce("Saved date cleared.", "Gespeichertes Datum gelöscht.");
      } catch {
        announce(
          "This browser could not clear the saved date.",
          "Dieser Browser konnte das gespeicherte Datum nicht löschen."
        );
      }
    });
    on(reviewDownload, "click", () =>
      exportICS(
        [...byDate.values()],
        "onocra-editorial-review-calendar.ics",
        "editorial-review"
      )
    );
    if (saved)
      announce(
        "Saved on this device: " + saved,
        "Auf diesem Gerät gespeichert: " + saved
      );
    monthBox.hidden = false;
    draw();
    updateControls();
  }
  on(document, "astro:before-swap", () => {
    close(false);
    pause(root);
    headerObserver?.disconnect();
    abort.abort();
  });
})();
