import { readFileSync, writeFileSync } from "node:fs";
import prettier from "prettier";

const source = new URL(
  "../functions/_lib/latest-article-register.json",
  import.meta.url
);

const target = new URL(
  "../functions/_lib/latest-article-register.generated.js",
  import.meta.url
);

const registry = JSON.parse(readFileSync(source, "utf8"));

if (!Array.isArray(registry.records)) {
  throw new Error("Invalid article register: records missing");
}

const ids = registry.records.map(record => record.id);

if (ids.some(id => typeof id !== "string" || !id.trim())) {
  throw new Error("Invalid article register: missing record ID");
}

if (new Set(ids).size !== ids.length) {
  throw new Error("Duplicate article register IDs");
}

const options = await prettier.resolveConfig(target.pathname);

const output = await prettier.format(
  `export default ${JSON.stringify(registry, null, 2)};\n`,
  { ...options, parser: "babel" }
);

writeFileSync(target, output, "utf8");
