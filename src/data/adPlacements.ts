// ADS-07D: manual advertising only. Consent and live ad serving are separate.
export const publisherId = "ca-pub-7559507412843063";

export const adPlacements = {
  "homepage-footer": {
    route: "/",
    slot: import.meta.env.PUBLIC_ONOCRA_AD_SLOT_HOME_FOOTER,
  },
  "phones-gallery-main": {
    route: "/phones/gallery/",
    slot: import.meta.env.PUBLIC_ONOCRA_AD_SLOT_PHONES_MAIN,
  },
  "phones-gallery-footer": {
    route: "/phones/gallery/",
    slot: import.meta.env.PUBLIC_ONOCRA_AD_SLOT_PHONES_FOOTER,
  },
} as const;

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
  const entry = adPlacements[placement];
  if (!entry || entry.route !== route) return null;

  const slot = entry.slot;
  return typeof slot === "string" && /^\d{10}$/.test(slot) ? slot : null;
}
