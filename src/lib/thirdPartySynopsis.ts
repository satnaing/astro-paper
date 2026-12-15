import { esc } from "./reviewFlow";
import {
  PUBLISHERS,
  type ThirdPartyReview,
} from "../data/thirdPartySynopsisData";
import { reviewsForModel } from "./qualitativePhoneVerdict";
export interface ThirdPartySynopsisContext {
  modelIds: string[];
  devices: Array<{ id: string; name: string; brand: string }>;
  region: string;
  route: "explore" | "choose";
}
const bi = (en: string, de: string) =>
  `<span data-b30-lang="en" lang="en">${esc(en)}</span><span data-b30-lang="de" lang="de">${esc(de)}</span>`;
const article = (
  r: ThirdPartyReview
) => `<article class="tp-article"><h4>${esc(PUBLISHERS[r.publisher].name)} · ${esc(r.articleTitle)}</h4>
  <p class="tp-meta">${esc(r.variant)} · ${bi("Published", "Veröffentlicht")} ${esc(r.publishedOn)} · ${bi("Checked", "Geprüft")} ${esc(r.checkedOn)}</p>
  <ul>${r.findings.map(f => `<li><strong>${bi(f.subject, f.subjectDe ?? f.subject)}:</strong> ${bi(f.finding, f.findingDe ?? f.finding)}</li>`).join("")}</ul>
  <p class="tp-meta">${bi("Findings apply to the tested variant and methodology; not an ONOCRA benchmark.", "Ergebnisse gelten für Testvariante und Testmethode; kein ONOCRA-Benchmark.")}</p>
  <a href="${esc(r.articleUrl)}" target="_blank" rel="noopener noreferrer">${bi("Read original review ↗", "Originaltest lesen ↗")}</a>
</article>`;
export function buildThirdPartySynopsis(
  ctx: ThirdPartySynopsisContext
): string {
  const models = [...new Set(ctx.modelIds)].slice(0, 3);
  const reviewMap = models.map(id => ({
    id,
    reviews: reviewsForModel(id, ctx.region),
  }));
  const coverage = reviewMap.filter(x => x.reviews.length).length;
  const publishers =
    ctx.region === "US" ? "Consumer Reports + PCMag" : "Notebookcheck + Which?";
  return `<div class="tp-synopsis" data-no-translate>
    <p class="tp-summary">${bi(ctx.region === "US" ? "US research panel" : "European research panel", ctx.region === "US" ? "US-Testquellen" : "Europäische Testquellen")}: ${esc(publishers)} · ${bi(`${coverage} of ${models.length} selected/reference models covered`, `${coverage} von ${models.length} Auswahl-/Referenzmodellen abgedeckt`)}</p>
    <p class="tp-caution">${bi("Attributed editorial paraphrases, not ONOCRA tests or publisher endorsements. Test units and methods can differ. No review coverage is not a negative rating. Membership-only results have not been inferred.", "Redaktionelle Zusammenfassungen mit Quellenangabe, keine ONOCRA-Tests oder Empfehlungen der Verlage. Testgeräte und Methoden können abweichen. Fehlende Testabdeckung ist keine negative Bewertung. Ergebnisse hinter Bezahlschranken werden nicht unterstellt.")}</p>
    ${reviewMap.map(({ id, reviews }) => `<section class="tp-model"><h3>${esc(ctx.devices.find(d => d.id === id)?.name ?? id)}</h3>${reviews.length ? reviews.map(article).join("") : `<p class="tp-unavailable">${bi("No verified article-level findings for this exact model in the selected source panel.", "Keine geprüften Testergebnisse für dieses Modell in der gewählten Quellengruppe.")}</p>`}</section>`).join("")}
  </div>`;
}
/** Namespaced CSS for integrations outside the Step 5 page. */
export const thirdPartySynopsisCss = `
.tp-synopsis{font-size:.91rem;line-height:1.55}.tp-summary{font-weight:700}.tp-meta,.tp-caution{font-size:.8rem}.tp-model{border-top:1px solid #8caa984d;padding:.8rem 0}.tp-article{padding:.4rem 0}.tp-article ul{padding-left:1.25rem}.tp-article a{text-decoration:underline}
`;
