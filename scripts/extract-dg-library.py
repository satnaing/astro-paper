"""Read-only extraction of the registered D&G library for human editorial review.

Does not approve, publish, fetch external URLs, or change source documents.
Run with Python 3 and Poppler (pdftotext, pdfinfo).
"""
import argparse
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "public" / "guides" / "library" / "documents"
REGISTRY = ROOT / "src" / "data" / "diagnosticsguides" / "library.json"
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
R = "{http://schemas.openxmlformats.org/package/2006/relationships}"

PRIORITY = {
    "device-migration-secure-transfer": "Data loss, backups, account ownership",
    "imei-registry-anti-theft": "Privacy, ownership, theft reporting, regional rules",
    "carrier-unlock-sim-regulations": "Current country-specific carrier rules",
    "right-to-repair-parts-serialization": "Current jurisdiction, safety, warranty",
    "onocra-guide-public-ip-cgnat-ipv6-port-forwarding-remote-access": "Network exposure and safe remote access",
    "onocra-guide-broadband-contracts-introductory-pricing-equipment-exit-costs": "Current consumer contract and cancellation rules",
    "onocra-guide-what-happens-in-a-power-cut-ont-modem-router-fwa-satellite": "Emergency calling, backup power, continuity",
    "performance-recovery-cache": "Data loss, destructive recovery steps",
    "smartphone-troubleshooting-master-matrix": "Device-specific safety and destructive actions",
    "tablet-troubleshooting-archive": "Device-specific safety and destructive actions",
    "tablet-troubleshooting-matrix": "Device-specific safety and destructive actions",
}


def git_blob(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode("ascii") + b"\0" + data).hexdigest()


def docx_text(path):
    sections = []
    links = []
    with zipfile.ZipFile(path) as z:
        names = sorted(z.namelist())
        for name in names:
            if not name.startswith("word/") or not name.endswith(".xml"):
                continue
            if not (
                name == "word/document.xml"
                or name.startswith("word/header")
                or name.startswith("word/footer")
                or name in ("word/footnotes.xml", "word/endnotes.xml", "word/comments.xml")
            ):
                continue
            root = ET.fromstring(z.read(name))
            lines = ["=== " + name + " ==="]
            for para in root.iter(W + "p"):
                value = "".join(t.text or "" for t in para.iter(W + "t"))
                if value.strip():
                    lines.append(value)
            sections.append("\n".join(lines))
        for name in names:
            if not name.startswith("word/") or not name.endswith(".rels"):
                continue
            root = ET.fromstring(z.read(name))
            for rel in root.iter(R + "Relationship"):
                if rel.get("TargetMode") == "External":
                    links.append({"part": name, "target": rel.get("Target"), "type": rel.get("Type")})
        images = [n for n in names if n.startswith("word/media/") and not n.endswith("/")]
    return "\n\n".join(sections), {"externalRelationships": links, "embeddedMediaCount": len(images)}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()
    out = args.output.resolve()
    if out.is_relative_to(ROOT):
        raise ValueError("Output must be outside the repository, never under public/")
    out.mkdir(parents=True, exist_ok=False)
    (out / "originals").mkdir()
    (out / "text").mkdir()
    registry = json.loads(REGISTRY.read_text(encoding="utf-8"))
    records = registry["resources"]
    manifest = []
    registered = set()
    errors = []
    for item in sorted(records, key=lambda x: (x["resourceId"] not in PRIORITY, x["resourceId"])):
        rid = item["resourceId"]
        name = Path(item["url"]).name
        path = ASSETS / name
        entry = {
            "resourceId": rid,
            "title": item["title"],
            "registeredPath": item["url"],
            "registeredBlob": item["sha"],
            "format": item["format"],
            "priority": "high" if rid in PRIORITY else "standard",
            "reviewFocus": PRIORITY.get(rid, "Accuracy, date, sources, localization, accessibility, rights"),
            "contentReviewed": False,
            "publicationApproved": False,
            "liveLinkValidated": False,
        }
        manifest.append(entry)
        try:
            if not rid or any(c not in "abcdefghijklmnopqrstuvwxyz0123456789-" for c in rid):
                raise ValueError("Unsafe resource ID")
            if item["url"] != "/guides/library/documents/" + name:
                raise ValueError("Unexpected registered path")
            if name in registered:
                raise ValueError("Duplicate registered path")
            registered.add(name)
            if path.is_symlink() or not path.is_file():
                raise ValueError("Missing or unsafe source file")
            data = path.read_bytes()
            actual = git_blob(data)
            entry.update({"actualBlob": actual, "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()})
            if actual != item["sha"]:
                raise ValueError("Registered Git blob differs from source")
            shutil.copyfile(path, out / "originals" / name)
            if item["format"] == "docx" and path.suffix == ".docx":
                extracted, metadata = docx_text(path)
            elif item["format"] == "pdf" and path.suffix == ".pdf":
                extracted = subprocess.run(
                    ["pdftotext", "-layout", str(path), "-"], capture_output=True,
                    check=True, text=True, encoding="utf-8", timeout=60
                ).stdout
                metadata = {"pdfinfo": subprocess.run(
                    ["pdfinfo", str(path)], capture_output=True,
                    check=True, text=True, encoding="utf-8", timeout=30
                ).stdout}
            else:
                raise ValueError("Unsupported or mismatched file format")
            (out / "text" / (rid + ".txt")).write_text(extracted, encoding="utf-8")
            entry.update({"textCharacters": len(extracted.strip()), "extractionMetadata": metadata,
                          "extractionStatus": "text-extracted" if extracted.strip() else "visual-review-required"})
        except Exception as error:
            entry.update({"extractionStatus": "error", "error": str(error)})
            errors.append(rid)
    extras = []
    for path in sorted(ASSETS.iterdir()):
        if path.name in registered or path.name == ".gitkeep" or not path.is_file() or path.is_symlink():
            continue
        blob = git_blob(path.read_bytes())
        extras.append({"name": path.name, "blob": blob, "matchesRegisteredIds": [
            r["resourceId"] for r in manifest if r.get("actualBlob") == blob
        ]})
    report = {
        "registered": len(records),
        "matchingBlobs": sum(r.get("actualBlob") == r["registeredBlob"] for r in manifest),
        "textExtracted": sum(r.get("extractionStatus") == "text-extracted" for r in manifest),
        "errors": errors,
        "unregisteredFiles": extras,
        "resources": manifest,
        "limitation": "Extraction is not content, visual, language, legal, accessibility, rights, or live URL review. No release authorization.",
    }
    (out / "manifest.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps({k: v for k, v in report.items() if k != "resources"}, indent=2))
    if errors:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
