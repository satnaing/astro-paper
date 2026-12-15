// ADS-07F: verified public AdSense unit IDs, shared by EN and DE.
// Live ads, vertical rails and review placements are independently gated.
export const publisherId = "ca-pub-7559507412843063";

type PlacementConfig = {
  route: string;
  slot: string;
  format: "horizontal" | "vertical";
  stage: "core" | "sidebar" | "review" | "hold";
};

export const adPlacements = {
  "homepage-footer": {
    route: "/",
    slot: "1871594520",
    format: "horizontal",
    stage: "core",
  },
  "phones-gallery-main": {
    route: "/phones/gallery/",
    slot: "4165576217",
    format: "horizontal",
    stage: "core",
  },
  "phones-gallery-footer": {
    route: "/phones/gallery/",
    slot: "1751165861",
    format: "horizontal",
    stage: "core",
  },
  "phones-gallery-sidebar": {
    route: "/phones/gallery/",
    slot: "5631389486",
    format: "vertical",
    stage: "sidebar",
  },
  "tablets-gallery-main": {
    route: "/tablets/gallery/",
    slot: "2761683567",
    format: "horizontal",
    stage: "core",
  },
  "tablets-gallery-footer": {
    route: "/tablets/gallery/",
    slot: "8241561751",
    format: "horizontal",
    stage: "core",
  },
  "tablets-gallery-sidebar": {
    route: "/tablets/gallery/",
    slot: "1500572780",
    format: "vertical",
    stage: "sidebar",
  },
  "phones-flagship-reviews": {
    route: "/phones/flagship-reviews/",
    slot: "6317785193",
    format: "horizontal",
    stage: "review",
  },
  "phones-reviews-sidebar": {
    route: "/phones/flagship-reviews/",
    slot: "8062111703",
    format: "vertical",
    stage: "hold",
  },
} as const satisfies Record<string, PlacementConfig>;

export type AdPlacement = keyof typeof adPlacements;

export function getAdSlot(placement: AdPlacement, pathname: string) {
  if (
    import.meta.env.PUBLIC_ONOCRA_ADSENSE_CMP !== "true" ||
    import.meta.env.PUBLIC_ONOCRA_ADSENSE_LIVE !== "true"
  ) {
    return null;
  }

  const route =
    pathname.replace(/^\/(?:en|de)(?=\/|$)/, "").replace(/\/+$/, "") + "/";
  const entry: PlacementConfig = adPlacements[placement];

  if (!entry || entry.route !== route || entry.stage === "hold") return null;
  if (
    entry.stage === "sidebar" &&
    import.meta.env.PUBLIC_ONOCRA_ADSENSE_SIDEBARS !== "true"
  ) {
    return null;
  }
  if (
    entry.stage === "review" &&
    import.meta.env.PUBLIC_ONOCRA_ADSENSE_REVIEWS !== "true"
  ) {
    return null;
  }

  return /^\d{10}$/.test(entry.slot) ? entry.slot : null;
}
