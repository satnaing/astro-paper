#!/usr/bin/env python3
"""Generate a private deployment snapshot from actual built gallery markup.
No source or status is inferred from task checkboxes. No public output is written.
"""
import argparse
import json
import re
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from collections import Counter
import importlib.util

# Reuse the approved phone audit's exact CTS field schema.
spec = importlib.util.spec_from_file_location(
    "phone_audit", Path(__file__).with_name("audit-phone-gallery.py")
)
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)
MARKETS = audit.MARKETS
TABLET_LABELS = (
    "Processor / chipset", "Display", "Refresh rate", "RAM", "Storage (ROM)",
    "Cameras", "Battery", "Charging", "Network / 5G", "Software at launch",
    "Update support", "Security", "Connectivity", "Water / dust rating",
)
UNKNOWN = re.compile(r"^(?:not (?:verified|recorded|available)|unknown|n/a|pending|—|-)$", re.I)


def present(value):
    return isinstance(value, str) and bool(value.strip()) and not UNKNOWN.fullmatch(value.strip())


def phone_fields(raw):
    payload = json.loads(raw)
    if set(payload) != set(MARKETS):
        raise ValueError("Phone markets differ from audit")
    result = {}
    for market in MARKETS:
        sections = payload[market]["sections"]
        groups = {g["id"]: g["fields"] for s in sections for g in s["groups"]}
        mapping = {k: tuple(f["key"] for f in fs) for k, fs in groups.items()}
        if len(sections) != 6 or mapping != audit.GROUPS:
            raise ValueError("Phone field mapping differs from audit")
        missing, supplemental, measured = [], 0, 0
        for fields in groups.values():
            for f in fields:
                key = f["key"]
                primary = f.get("primary") or {}
                refs = f.get("references", [])
                labs = f.get("measurements", [])
                if key in audit.MEASURED:
                    measured += bool(labs)
                elif not (primary.get("value") or refs or labs):
                    missing.append(key)
                elif not (primary.get("value") and primary.get("status") == "local"):
                    supplemental += 1
        result[market] = dict(required=sum(len(fs) for fs in audit.GROUPS.values())-len(audit.MEASURED), missing=missing, measured=measured,
                              measuredRequired=len(audit.MEASURED), nonLocal=supplemental)
    return result


def tablet_fields(raw):
    payload = json.loads(raw)
    if set(payload) != set(MARKETS):
        raise ValueError("Tablet markets differ from audit")
    result = {}
    for market in MARKETS:
        rows = payload[market]
        labels = [f["label"] for f in rows]
        if tuple(labels) != TABLET_LABELS:
            raise ValueError("Tablet display field mapping changed")
        missing = [f["label"] for f in rows
                   if not (present(f.get("value")) and present(f.get("source")))]
        result[market] = dict(required=len(TABLET_LABELS), missing=missing)
    return result


class CardParser(HTMLParser):
    def __init__(self, domain):
        super().__init__(convert_charrefs=True)
        self.domain = domain
        self.records = {}
        self.current = None
        self.market = None
        self.depth = 0
        self.placeholders = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "cg-placeholder-card" in (a.get("class") or "").split():
            self.placeholders += 1
        if tag == "article":
            self.depth += 1
            if "data-card" in a:
                if self.current is not None:
                    raise ValueError("Nested cards")
                ident = a["data-model"]
                if not ident or ident in self.records:
                    raise ValueError("Duplicate or missing model")
                fields = phone_fields(a["data-cts-reading"]) if self.domain == "phones" else tablet_fields(a["data-spec-data"])
                card = dict(id=ident, name=a["data-name"], brand=a["data-brand"],
                            year=a.get("data-year") or "", condition=a["data-track"],
                            image=False, fields=fields,
                            prices={m: [] for m in MARKETS})
                self.records[ident] = card
                self.current = card
                self.card_depth = self.depth
                self.market = None
        if self.current is not None:
            if "data-gallery-photo" in a and tag == "img":
                self.current["image"] = bool(json.loads(a.get("data-candidates") or "[]"))
            if "pg-market-price" in (a.get("class") or "").split():
                self.market = a.get("data-market")
            if "data-price-row" in a and self.market in MARKETS:
                try:
                    amount = float(a.get("data-amount") or "")
                    valid = 0 < amount < float("inf")
                except ValueError:
                    valid = False
                if (valid and a.get("data-reference-kind") in ("manufacturer-new", "local-single-source", "overseas-converted", "gallery-archived")
                        and (self.domain != "tablets" or "hidden" not in a)):
                    kind = a["data-reference-kind"]
                    if kind not in self.current["prices"][self.market]:
                        self.current["prices"][self.market].append(kind)

    def handle_endtag(self, tag):
        if tag == "article":
            if self.current is not None and self.card_depth == self.depth:
                self.current, self.market = None, None
            self.depth -= 1


def snapshot_domain(domain, html, phone_db):
    parser = CardParser(domain)
    parser.feed(html)
    parser.close()
    if domain == "computers":
        if parser.records or not parser.placeholders:
            raise ValueError("Computer gallery needs a verified model contract")
        return dict(status="planned", modelCount=0, records=[], placeholderCount=parser.placeholders)
    records = sorted(parser.records.values(), key=lambda x: (x["brand"], x["name"], x["id"]))
    if not records:
        raise ValueError("No gallery cards")
    expected = None
    if domain == "phones":
        catalogue = json.loads(phone_db.read_text(encoding="utf-8"))["models"]
        expected = len(catalogue)
        if expected != len({m["modelId"] for m in catalogue}):
            raise ValueError("Duplicate phone source IDs")
        if {m["modelId"]: m["brand"] for m in catalogue} != {r["id"]: r["brand"] for r in records}:
            raise ValueError("Gallery/source phone inventory mismatch")
    counts = Counter()
    for row in records:
        counts["images"] += row["image"]
        for m in MARKETS:
            f = row["fields"][m]
            counts["specTotal"] += f["required"]
            counts["specPresent"] += f["required"] - len(f["missing"])
            counts["measured"] += f.get("measured", 0)
            counts["measuredTotal"] += f.get("measuredRequired", 0)
            counts["pricePresent"] += bool(row["prices"][m])
            counts["archivePrice"] += "gallery-archived" in row["prices"][m]
    return dict(status="audited", modelCount=len(records), expectedModels=expected,
                images=counts["images"], specPresent=counts["specPresent"],
                specTotal=counts["specTotal"], pricePresent=counts["pricePresent"],
                priceTotal=len(records)*len(MARKETS), archivePrice=counts["archivePrice"],
                measured=counts["measured"], measuredTotal=counts["measuredTotal"],
                records=records)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist", type=Path, default=Path("dist"))
    ap.add_argument("--out", type=Path, default=Path("functions/_lib/gallery-control.generated.js"))
    ap.add_argument("--phone-db", type=Path, default=Path("src/data/phones/ONOCRA_CTS_V2_Candidate.json"))
    args = ap.parse_args()
    domains = {}
    for domain in ("phones", "tablets", "computers"):
        try:
            html = (args.dist / domain / "gallery/index.html").read_text(encoding="utf-8")
            domains[domain] = snapshot_domain(domain, html, args.phone_db)
        except (OSError, ValueError, KeyError, TypeError, AttributeError, IndexError) as exc:
            # A changed or absent gallery is unverified, never falsely 0% or complete.
            print(f"Gallery control: {domain} unverified ({type(exc).__name__})")
            domains[domain] = dict(status="unverified", records=[])
    result = dict(version=1, generatedAt=datetime.now(timezone.utc).isoformat(), domains=domains)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text("export default " + json.dumps(result, ensure_ascii=True, separators=(",", ":")) + ";\n", encoding="utf-8")
    print("Gallery control snapshot generated (private Functions bundle).")
    # Keep the private article module synchronized with its JSON source of record.
    source = Path("functions/_lib/latest-article-register.json")
    target = source.with_suffix(".generated.js")
    registry = json.loads(source.read_text(encoding="utf-8"))
    target.write_text("// Generated from latest-article-register.json; do not edit.\nexport default " + json.dumps(registry, ensure_ascii=True, indent=2) + ";\n", encoding="utf-8")


if __name__ == "__main__":
    main()
