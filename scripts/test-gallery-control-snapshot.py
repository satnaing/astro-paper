"""Exercise gallery count extraction, then optionally validate the deployment snapshot."""
import argparse
import html
import importlib.util
import json
import tempfile
from pathlib import Path

spec = importlib.util.spec_from_file_location("builder", Path(__file__).with_name("build-gallery-control.py"))
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)

def attr(obj):
    return html.escape(json.dumps(obj), quote=True)

groups = []
for group, fields in builder.audit.GROUPS.items():
    groups.append({"id": group, "fields": [
        {"key": key, "primary": {"value": "example", "status": "local"}} if key not in builder.audit.MEASURED
        else {"key": key, "measurements": [{"value": 1}]} if key == "cpuTest"
        else {"key": key}
        for key in fields
    ]})
sections = [{"groups": [g]} for g in groups[:5]] + [{"groups": groups[5:]}]
payload = {m: {"sections": sections} for m in builder.MARKETS}
phone = f"""<article data-card data-model="phone-a" data-name="Model &amp; One" data-brand="Fixture" data-year="2025" data-track="new" data-cts-reading="{attr(payload)}">
<img data-gallery-photo data-candidates="{attr(["/phones/test.webp"])}">
<div class="pg-market-price" data-market="US"><div data-price-row data-amount="200" data-reference-kind="gallery-archived"></div></div>
<div class="pg-market-price" data-market="DE"><div data-price-row data-amount="300" data-reference-kind="manufacturer-new"></div></div>
<div class="pg-market-price" data-market="UK"><div data-price-row data-amount="0" data-reference-kind="local-single-source"></div></div>
</article>"""
with tempfile.TemporaryDirectory() as path:
    db = Path(path)/"db.json"
    db.write_text(json.dumps({"models":[{"modelId":"phone-a","brand":"Fixture"}]}))
    data = builder.snapshot_domain("phones", phone, db)
    assert data["modelCount"] == data["expectedModels"] == data["images"] == 1
    assert data["specPresent"] == data["specTotal"] == 57
    assert data["pricePresent"] == 2 and data["priceTotal"] == 3 and data["archivePrice"] == 1
    assert data["measured"] == 3 and data["measuredTotal"] == 21
    assert data["records"][0]["name"] == "Model & One"
    try:
        builder.snapshot_domain("phones", phone+phone, db)
    except ValueError:
        pass
    else:
        raise AssertionError("duplicate model accepted")
    tablet_rows = [{"label": label, "value": "Example", "source": "https://example.org/model"}
                   for label in builder.TABLET_LABELS]
    tablet_rows[0]["value"] = "Not verified"
    p = {m:tablet_rows for m in builder.MARKETS}
    tablet = f'<article data-card data-model="tablet-a" data-name="Tablet A" data-brand="Fixture" data-track="new" data-spec-data="{attr(p)}"></article>'
    d = builder.snapshot_domain("tablets", tablet, db)
    assert d["specPresent"] == 39 and d["specTotal"] == 42 and d["pricePresent"] == 0
    computer = builder.snapshot_domain("computers", '<article><div class="cg-placeholder-card"></div></article>', db)
    assert computer["status"] == "planned" and computer["modelCount"] == 0

ap = argparse.ArgumentParser()
ap.add_argument("--built", action="store_true")
args = ap.parse_args()
if args.built:
    src = Path("functions/_lib/gallery-control.generated.js").read_text()
    assert src.startswith("export default ")
    snapshot = json.loads(src[len("export default "):].rstrip().removesuffix(";"))
    phone = snapshot["domains"]["phones"]
    tablet = snapshot["domains"]["tablets"]
    assert phone["status"] == tablet["status"] == "audited"
    assert phone["modelCount"] == phone["expectedModels"] > 0
    assert phone["specTotal"] == phone["modelCount"]*3*19
    assert tablet["specTotal"] == tablet["modelCount"]*3*14
    for d in (phone, tablet):
        assert d["priceTotal"] == d["modelCount"]*3
        assert 0 <= d["pricePresent"] <= d["priceTotal"]
        assert 0 <= d["specPresent"] <= d["specTotal"]
    assert not Path("dist/functions/_lib/gallery-control.generated.js").exists()
print("Gallery inventory snapshot checks passed.")
