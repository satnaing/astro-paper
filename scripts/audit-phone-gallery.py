#!/usr/bin/env python3
"""Audit ONOCRA's built gallery against CTS V2; read-only, standard library only.

From the repository root after pnpm run build:
  python3 scripts/audit-phone-gallery.py
Or pass --html /path/to/gallery.html or --database-only.
"""
import argparse
import csv
import json
from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path

GROUPS = {
    "processor": ("chipset",),
    "memoryStorage": ("ram", "storage"),
    "actualPerformance": ("cpuTest", "gpuTest", "sustained"),
    "cameraHardware": ("cameras", "zoom"),
    "photoVideo": ("videoCapability", "cameraTest", "videoTest"),
    "battery": ("battery", "enduranceTest"),
    "charging": ("charging", "fullChargeTest"),
    "screen": ("display", "refresh"),
    "brightness": ("brightness",),
    "softwareLongevity": ("software", "support"),
    "security": ("security",),
    "designDurability": ("dimensions", "ipRating"),
    "connectivity": ("connectivity",),
    "mobileNetwork": ("sim", "network"),
}
MARKETS = ("US", "UK", "DE")
MEASURED = {"cpuTest", "gpuTest", "sustained", "cameraTest", "videoTest",
            "enduranceTest", "fullChargeTest"}
VARIANT = {"chipset", "ram", "storage", "sim", "network"}
FIELDS = {field: group for group, fields in GROUPS.items() for field in fields}


class Gallery(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.cards = {}
        self.card = None
        self.market = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "article" and "data-card" in a:
            model = a["data-model"]
            if model in self.cards:
                raise ValueError(f"Duplicate gallery model {model}")
            self.card = {
                "model": model,
                "name": a["data-name"],
                "brand": a["data-brand"],
                "condition": a["data-track"],
                "cts": json.loads(a["data-cts-reading"]),
                "prices": {market: [] for market in MARKETS},
            }
            self.cards[model] = self.card
            self.market = None
        elif self.card and "pg-market-price" in a.get("class", "").split():
            self.market = a["data-market"]
        elif self.card and self.market and "data-price-row" in a:
            self.card["prices"][self.market].append({
                "storage": a.get("data-storage-gb", ""),
                "midpoint": a.get("data-amount", ""),
                "range": a.get("data-range", ""),
                "reference_kind": a.get("data-reference-kind", ""),
                "checked_on": a.get("data-observed", ""),
            })

    def handle_endtag(self, tag):
        if tag == "article" and self.card:
            self.card = None
            self.market = None


def write_csv(path, rows, names):
    with path.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=names)
        writer.writeheader()
        writer.writerows(rows)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--html", type=Path, default=Path("dist/phones/gallery/index.html"))
    ap.add_argument("--database", type=Path, default=Path("src/data/phones/ONOCRA_CTS_V2_Candidate.json"))
    ap.add_argument("--out", type=Path, default=Path("gallery-audit"))
    ap.add_argument("--archive", type=Path, default=Path("src/data/phones/galleryArchivedPricingDB04.json"))
    ap.add_argument("--database-only", action="store_true")
    args = ap.parse_args()
    data = json.loads(args.database.read_text(encoding="utf-8"))
    actual_groups = {g["id"]: tuple(g["fields"]) for g in data["groups"]}
    if actual_groups != GROUPS:
        raise ValueError("CTS groups or fields differ from approved gallery mapping")
    models = {d["modelId"]: d for d in data["models"]}
    if len(models) != len(data["models"]):
        raise ValueError("Duplicate candidate model IDs")
    observations = Counter()
    queue = Counter()
    supplements = Counter()
    scoped_candidates = Counter()
    regional_queue = defaultdict(set)
    for model, d in models.items():
        for e in d["observations"]:
            if FIELDS.get(e["field"]) != e["group"]:
                raise ValueError(f"Incorrect group for {model}: {e['field']}")
            observations[(model, e["field"])] += 1
            for market in MARKETS:
                if e.get("market") in (None, "", market) or market in (
                    (e.get("raw") or {}).get("targetMarkets") or []
                ):
                    scoped_candidates[(model, market, e["field"])] += 1
        for e in d["queue"]:
            if e.get("field") in FIELDS:
                queue[(model, e["field"])] += 1
                for market in MARKETS:
                    if e.get("market") in (None, "", market):
                        regional_queue[(model, market, e["field"])].add(str(e.get("status", "")))
    for p in sorted(args.database.parent.glob("ctsSupplementB6704*.json")):
        for e in json.loads(p.read_text(encoding="utf-8")):
            if e["modelId"] not in models or e["field"] not in FIELDS:
                raise ValueError(f"Unmapped supplemental record: {p.name}: {e}")
            supplements[(e["modelId"], e["field"])] += 1
    args.out.mkdir(parents=True, exist_ok=True)
    mapping = []
    for model, d in models.items():
        for field, group in FIELDS.items():
            key = (model, field)
            mapping.append({
                "brand": d["brand"], "model": model, "group": group, "field": field,
                "recorded_candidates": observations[key],
                "supplemental_candidates": supplements[key],
                "historic_queue": queue[key],
            })
    write_csv(args.out / "database-mapping.csv", mapping, list(mapping[0]))
    summary = {
        "models": len(models),
        "groups": len(GROUPS), "fields": len(FIELDS),
        "candidate_records": sum(observations.values()),
        "supplemental_records": sum(supplements.values()),
        "historic_queue_records": sum(queue.values()),
    }
    if not args.database_only:
        parser = Gallery()
        parser.feed(args.html.read_text(encoding="utf-8"))
        parser.close()
        if set(parser.cards) != set(models):
            raise ValueError(
                f"Gallery/catalogue mismatch; absent={sorted(set(models)-set(parser.cards))}; "
                f"unexpected={sorted(set(parser.cards)-set(models))}"
            )
        rows, prices = [], []
        archive = defaultdict(list)
        if args.archive.exists():
            for record in json.loads(args.archive.read_text(encoding="utf-8")):
                archive[(record["modelId"], record["market"])].append(record)
        archive_cells = 0
        archive_rows = 0
        for model, card in parser.cards.items():
            if card["brand"] != models[model]["brand"] or set(card["cts"]) != set(MARKETS):
                raise ValueError(f"Gallery brand or market mismatch: {model}")
            for market in MARKETS:
                payload = card["cts"][market]
                if len(payload["sections"]) != 6:
                    raise ValueError(f"Gallery section mismatch: {model}/{market}")
                groups = {
                    g["id"]: g["fields"]
                    for section in payload["sections"]
                    for g in section["groups"]
                }
                actual = {g: tuple(f["key"] for f in fs) for g, fs in groups.items()}
                if actual != GROUPS:
                    raise ValueError(f"Gallery mapping mismatch: {model}/{market}")
                for group, fields in groups.items():
                    for field in fields:
                        primary = field.get("primary")
                        refs = field.get("references", [])
                        labs = field.get("measurements", [])
                        if primary and primary.get("value"):
                            status = primary.get("status", "primary")
                            if status == "local":
                                status = "local_source"
                            elif status == "price":
                                status = "price_configuration_only"
                            else:
                                status = "source_market"
                        elif refs or labs:
                            status = "supplementary_only"
                        else:
                            status = "missing"
                        key = field["key"]
                        regional = scoped_candidates[(model, market, key)]
                        all_candidates = observations[(model, key)] + supplements[(model, key)]
                        flags = regional_queue[(model, market, key)]
                        if key in MEASURED:
                            action = ("test_observation_present" if labs else
                                      "review_saved_test_candidate" if all_candidates else
                                      "independent_test_gap")
                        elif status == "local_source":
                            action = "description_present"
                        elif status == "price_configuration_only":
                            action = "verify_storage_source"
                        elif status == "source_market":
                            action = "regional_variant_review" if key in VARIANT else "description_present"
                        elif status == "supplementary_only":
                            action = "review_existing_reference"
                        elif any("regional" in f.lower() and "exception" in f.lower() for f in flags):
                            action = "review_regional_exception"
                        elif regional or supplements[(model, key)]:
                            action = "review_saved_evidence_or_gallery_gate"
                        elif all_candidates:
                            action = "review_other_market_evidence"
                        else:
                            action = "manufacturer_research_gap"
                        rows.append({
                            "brand": card["brand"], "model": model, "name": card["name"],
                            "market": market, "group": group, "field": field["key"],
                            "status": status,
                            "lane": "independent_test" if key in MEASURED else "description",
                            "action": action,
                            "regional_candidate_count": regional,
                            "historic_regional_status": " | ".join(sorted(flags)),
                            "value": primary.get("value", "") if primary else "",
                            "source": primary.get("source", "") if primary else "",
                            "supplementary_refs": len(refs),
                            "lab_refs": len(labs),
                            "reference_values": " | ".join(str(e.get("value", "")) for e in refs),
                            "reference_sources": " | ".join(str(e.get("source", "")) for e in refs),
                            "lab_sources": " | ".join(str(e.get("source", "")) for e in labs),
                            "retained_extra_refs": field.get("additional", 0),
                            "database_candidates_all_scopes": observations[(model, field["key"])],
                            "supplemental_candidates_all_scopes": supplements[(model, field["key"])],
                        })
                p = card["prices"][market]
                archived = [x for x in p if x["reference_kind"] == "gallery-archived"]
                if archived:
                    if len(archived) != len(p):
                        raise ValueError(f"Archived references must not replace validated rows: {model}/{market}")
                    expected = sorted((str(r["storageGB"]), float(r["amount"]), r["recordedOn"])
                                      for r in archive[(model, market)])
                    actual = sorted((r["storage"], float(r["midpoint"]), r["checked_on"])
                                    for r in archived)
                    if actual != expected or any(not r["range"] for r in archived):
                        raise ValueError(f"Archive price mismatch: {model}/{market}")
                    archive_cells += 1
                    archive_rows += len(archived)
                elif archive.get((model, market)) and not p:
                    raise ValueError(f"Missing mapped archive reference: {model}/{market}")
                prices.append({
                    "brand": card["brand"], "model": model, "market": market,
                    "condition": card["condition"],
                    "status": ("archived_indicative_reference" if archived else
                               "indicative_reference" if p else "missing"),
                    "reference_count": len(p),
                    "storage_options": " | ".join(x["storage"] for x in p),
                    "ranges": " | ".join(x["range"] for x in p),
                    "checked_on": " | ".join(x["checked_on"] for x in p),
                })
        write_csv(args.out / "gallery-field-coverage.csv", rows, list(rows[0]))
        write_csv(args.out / "gallery-research-queue.csv",
                  [r for r in rows if r["status"] in {
                      "missing", "supplementary_only", "price_configuration_only"
                  }], list(rows[0]))
        write_csv(args.out / "gallery-price-coverage.csv", prices, list(prices[0]))
        # A candidate count is a stocktake, not proof that the evidence is usable.
        tasks = defaultdict(list)
        for r in rows:
            if r["action"] not in {"description_present", "test_observation_present"}:
                tasks[(r["brand"], r["model"], r["field"], r["action"])].append(r)
        priorities = {
            "review_saved_evidence_or_gallery_gate": 1,
            "review_existing_reference": 2,
            "review_other_market_evidence": 3,
            "regional_variant_review": 4,
            "verify_storage_source": 5,
            "review_regional_exception": 6,
            "manufacturer_research_gap": 7,
            "review_saved_test_candidate": 8,
            "independent_test_gap": 9,
        }
        dedup = [{
            "priority": priorities[action], "brand": brand, "model": model,
            "group": FIELDS[field], "field": field, "action": action,
            "markets": " | ".join(sorted(r["market"] for r in rs)),
            "regional_cells": len(rs),
            "saved_candidates_all_scopes": rs[0]["database_candidates_all_scopes"],
            "supplemental_candidates_all_scopes": rs[0]["supplemental_candidates_all_scopes"],
        } for (brand, model, field, action), rs in tasks.items()]
        dedup.sort(key=lambda r: (r["priority"], r["brand"], r["model"], r["field"]))
        write_csv(args.out / "gallery-prioritised-tasks.csv", dedup,
                  ["priority", "brand", "model", "group", "field", "action",
                   "markets", "regional_cells", "saved_candidates_all_scopes",
                   "supplemental_candidates_all_scopes"])
        write_csv(args.out / "gallery-price-gaps.csv",
                  [r for r in prices if r["status"] == "missing"], list(prices[0]))
        group_status = Counter((r["group"], r["status"]) for r in rows)
        summary.update({
            "gallery_models": len(parser.cards),
            "gallery_model_market_fields": len(rows),
            "field_status_counts": dict(Counter(r["status"] for r in rows)),
            "group_status_counts": {
                group: {status: count for (g, status), count in group_status.items() if g == group}
                for group in GROUPS
            },
            "price_status_counts": dict(Counter(r["status"] for r in prices)),
            "archived_price_cells": archive_cells,
            "archived_price_configurations": archive_rows,
            "descriptive_cells": sum(r["lane"] == "description" for r in rows),
            "descriptive_missing": sum(r["lane"] == "description" and r["status"] == "missing" for r in rows),
            "measured_cells": sum(r["lane"] == "independent_test" for r in rows),
            "measured_with_lab": sum(r["lane"] == "independent_test" and r["lab_refs"] > 0 for r in rows),
            "actions": dict(Counter(r["action"] for r in rows)),
            "unique_tasks_by_action": dict(Counter(r["action"] for r in dedup)),
            "brand_status_counts": {
                brand: dict(Counter(r["status"] for r in rows if r["brand"] == brand))
                for brand in sorted({r["brand"] for r in rows})
            },
            "price_status_by_brand": {
                brand: dict(Counter(r["status"] for r in prices if r["brand"] == brand))
                for brand in sorted({r["brand"] for r in prices})
            },
        })
    (args.out / "summary.json").write_text(json.dumps(summary, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
