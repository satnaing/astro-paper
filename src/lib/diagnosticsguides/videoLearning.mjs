export const LEARNING_POLICY = "OBLF-V1.0";

export const VIDEO_CLASSIFICATIONS = Object.freeze([
  "awareness",
  "educational",
  "quick-help",
  "training",
  "demonstration",
  "assessment",
  "peer-guidance",
  "promotional",
]);

export const FLAGSHIP_PROGRAMMES = Object.freeze([
  "elderly-digital-independence",
  "seed-sapling",
  "household-digital-empowerment",
  "catch-the-leap",
]);

export const SECONDARY_PROGRAMMES = Object.freeze([
  "latest-technology-highlights",
]);

export const CONTENT_OWNERSHIP_MAP = Object.freeze({
  onocra: "onocra-original",
  "third-party": "third-party-recommended",
});

const hasText = value => typeof value === "string" && value.trim().length > 0;

const bilingual = value => hasText(value?.en) && hasText(value?.de);

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) return false;
  const date = new Date(value);
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

export function evaluateVideoLearning(video, today) {
  const learning = video?.learning;
  const missing = [];

  if (!validDate(today)) {
    throw new Error("Valid evaluation date required");
  }

  if (!learning || learning.schemaVersion !== 1) {
    return {
      ready: false,
      missing: ["learning-schema"],
    };
  }

  if (!["onocra", "third-party"].includes(learning.ownership))
    missing.push("ownership");

  if (!VIDEO_CLASSIFICATIONS.includes(learning.classification))
    missing.push("classification");

  if (
    !Array.isArray(learning.audiences) ||
    !learning.audiences.length ||
    !learning.audiences.every(hasText)
  )
    missing.push("audiences");

  if (!bilingual(learning.objective)) missing.push("objective");

  if (!bilingual(learning.knowledgeOutcome)) missing.push("knowledge-outcome");

  if (!bilingual(learning.practicalOutcome)) missing.push("practical-outcome");

  if (
    !["suitable", "assistance-required", "not-suitable"].includes(
      learning.seniorSuitability
    )
  )
    missing.push("senior-suitability");

  if (
    ["educational", "quick-help", "training", "assessment"].includes(
      learning.classification
    ) &&
    !hasText(learning.assessmentId)
  )
    missing.push("assessment-reference");

  if (!validDate(learning.nextReviewOn)) missing.push("review-date");
  else if (learning.nextReviewOn <= today) missing.push("review-due");

  if (learning.learningApproved !== true) missing.push("learning-approval");

  return {
    ready: missing.length === 0,
    missing,
  };
}
