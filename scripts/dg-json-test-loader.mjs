// Node 24 regression harness only. Cloudflare's older Pages bundler accepts
// plain static JSON imports; Node requires JSON import attributes.
// Scope the adapter to the two D&G registry directories, not arbitrary modules.
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
const roots = [
  new URL("../src/data/diagnosticsguides/", import.meta.url).href,
  new URL("../functions/_lib/", import.meta.url).href,
];
registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith(".json") && roots.some(root => url.startsWith(root))) {
      const raw = readFileSync(new URL(url), "utf8");
      return {
        format: "module",
        source: "export default JSON.parse(" + JSON.stringify(raw) + ");",
        shortCircuit: true,
      };
    }
    return nextLoad(url, context);
  },
});
