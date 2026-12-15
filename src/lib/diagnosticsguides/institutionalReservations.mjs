// DG-OR03D: inert physical reservations only. No ad-serving or campaign activation implementation.
export function reservationInventory(plan) {
  const expected = [
    ["BMS-A01", "build-skills", "intro", "horizontal"],
    ["BMS-A02", "build-skills", "rail", "vertical"],
    ["BMS-A03", "build-skills", "below-pathways", "horizontal"],
    ["PEER-A01", "peer-guidance", "intro", "horizontal"],
    ["PEER-A02", "peer-guidance", "rail", "vertical"],
    ["PEER-A03", "peer-guidance", "below-pathways", "horizontal"],
  ];
  if (
    plan.activation !== "disabled" ||
    plan.placements.length !== expected.length
  )
    throw new Error("Unexpected institutional reservation plan");
  return expected.map(([id, zone, anchor, format]) => {
    const matches = plan.placements.filter(p => p.id === id);
    if (
      matches.length !== 1 ||
      matches[0].format !== format ||
      matches[0].adSlot !== null
    )
      throw new Error("Invalid institutional reservation: " + id);
    return {
      id,
      zone,
      anchor,
      format,
      step: 2,
      activation: "disabled",
      campaignId: null,
      adSlot: null,
    };
  });
}

export function reservationPreviewEnabled({
  dev = false,
  flag = "",
  cloudflarePages = "",
  branch = "",
  url = "",
} = {}) {
  if (dev === true) return true;
  return (
    flag === "true" &&
    cloudflarePages === "1" &&
    typeof branch === "string" &&
    branch.length > 0 &&
    !["main", "master"].includes(branch.toLowerCase()) &&
    typeof url === "string" &&
    /^https:\/\/[a-z0-9-]+\.onocra\.pages\.dev\/?$/i.test(url)
  );
}

export function eligibleReservationIds(
  inventory,
  { step, zone, explicitZone, previewEnabled, context } = {}
) {
  if (
    step !== 2 ||
    previewEnabled !== true ||
    zone !== explicitZone ||
    context !== "general-pathway-landing" ||
    !["peer-guidance", "build-skills"].includes(zone)
  )
    return [];
  return inventory
    .filter(
      p =>
        p.zone === zone &&
        p.step === 2 &&
        p.activation === "disabled" &&
        p.adSlot === null &&
        p.campaignId === null
    )
    .map(p => p.id);
}
