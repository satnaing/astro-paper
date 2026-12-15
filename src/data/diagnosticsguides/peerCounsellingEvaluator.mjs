// DG-OR02B-02: deterministic draft evaluator. No network, storage or personal data collection.
export function evaluatePeer(input, method) {
  if (!input || typeof input !== "object" || input.adult !== true)
    return { status: "general-information-only", ranked: [] };
  const valid = (value, max) =>
    Number.isInteger(value) && value >= 0 && value <= max;
  const interests = input.interests || {};
  const skills = input.skills || {};
  const answered = method.questions.interests.options.filter(x =>
    valid(interests[x.id], 3)
  ).length;
  if (answered < method.scoring.minimumAnsweredInterests)
    return { status: "insufficient-interest-information", ranked: [] };
  const ranked = [];
  for (const p of method.profiles) {
    const values = [
      interests[p.primary],
      ...p.related.map(id => interests[id]),
    ];
    if (!values.every(v => valid(v, 3))) continue;
    const points = 2 * values[0] + values[1] + values[2];
    if (points === 0) continue;
    ranked.push({
      pathwayId: p.id,
      interestPoints: points,
      maxPoints: 12,
      learningNeeds: p.foundations.filter(
        id => valid(skills[id], 2) && skills[id] < 2
      ),
      unknownSkills: p.foundations.filter(id => !valid(skills[id], 2)),
      topicKeys: p.topicKeys,
      availability: "planned-check-course-registry",
    });
  }
  ranked.sort(
    (a, b) =>
      b.interestPoints - a.interestPoints ||
      a.pathwayId.localeCompare(b.pathwayId)
  );
  let rank = 0,
    previous = null;
  for (const item of ranked) {
    if (item.interestPoints !== previous) {
      rank++;
      previous = item.interestPoints;
    }
    item.rank = rank;
  }
  return {
    status: ranked.length
      ? "explore-options"
      : "no-matched-interest-explore-broadly",
    ranked,
    goal: method.questions.goal.options.includes(input.goal)
      ? input.goal
      : "unsure",
    market: method.questions.market.options.includes(input.market)
      ? input.market
      : "unsure",
    studySuggestion:
      input.weeklyHours === "under-2"
        ? "short-sessions"
        : input.weeklyHours === "2-5"
          ? "regular-weekly-practice"
          : input.weeklyHours === "6-plus"
            ? "extended-practice"
            : "choose-realistic-study-time",
    budgetSuggestion:
      input.budget === "free-only"
        ? "free-resources-first"
        : "compare-verified-total-costs",
    disclaimer:
      "Exploration only; not aptitude, qualification eligibility or employment prediction.",
  };
}
