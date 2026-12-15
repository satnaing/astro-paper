/** V19 research references extracted from the consolidated master. No numerical or commercial publication approval.
 * Manufacturer descriptions are source-market observations, not local SKU verification or measured improvements.
 * Independent research leads and forecast models are not exported to the catalogue. */
export type SamsungReference = {
  value: string;
  source: string;
  scope: string;
  note: string;
  checkedAt: string;
  publicationApproved: false;
  reviewGate: string;
};
export type SamsungModelReference = {
  canonicalId: string;
  id: string;
  slug: string;
  name: string;
  year: number;
  tier: string;
  role: string;
  identitySource: string;
  releaseScope: string;
  aliases: string[];
  common: Record<string, SamsungReference>;
  regions: Record<string, Record<string, SamsungReference>>;
};
export type SamsungPairReference = {
  from: string;
  to: string;
  relationship: string;
  automatic: boolean;
};
export const samsungReferences: SamsungModelReference[] = [
  {
    canonicalId: "SAMSUNG-GALAXYS24",
    id: "galaxy-s24",
    slug: "galaxy-s24",
    name: "Galaxy S24",
    year: 2024,
    tier: "S Standard",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-s24-series-is-now-available-worldwide",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYS24", "galaxy-s24", "samsung-galaxy-s24"],
    common: {
      chipset: {
        value:
          "Snapdragon 8 Gen 3 for Galaxy / Exynos 2400 (varies by device/market)",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "128 / 256 / 512 GB (global options)",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "50 MP main f/1.8; 12 MP ultrawide f/2.2; 10 MP telephoto f/2.4; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x true optical; 2x optical-quality crop",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "4000 mAh typical",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "25 W wired; manufacturer up to 50% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.2-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "1–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "2,600 nits advertised peak",
        source:
          "https://www.samsung.com/ae/support/mobile-devices/what-improvements-have-been-made-in-the-display-of-the-new-galaxy-s24-series/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 14 / One UI 6.1 at launch",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "7 OS generations + 7 years security from launch",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value: "Knox / Knox Vault; Auto Blocker and Galaxy AI privacy controls",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "147 × 70.6 × 7.6 mm; 167 g Sub6 / 168 g mmWave",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E; Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S921U",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Gen 3 for Galaxy",
          source:
            "https://news.samsung.com/us/enter-new-era-of-mobile-ai-samsung-galaxy-s24-series/?na=s",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/us/enter-new-era-of-mobile-ai-samsung-galaxy-s24-series/?na=s",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S921B",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-s/galaxy-s24-onyx-black-128gb-sm-s921bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Exynos 2400",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-s/galaxy-s24-onyx-black-128gb-sm-s921bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/uk/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S921B",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Exynos 2400",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        sim: {
          value: "Dual Nano-SIM or Nano-SIM + eSIM",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        network: {
          value: "5G and LTE supported",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS24+",
    id: "SAMSUNG-GALAXYS24PLUS",
    slug: "galaxy-s24-plus",
    name: "Galaxy S24+",
    year: 2024,
    tier: "S Plus",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-s24-series-is-now-available-worldwide",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS24+",
      "SAMSUNG-GALAXYS24PLUS",
      "galaxy-s24-plus",
      "samsung-galaxy-s24-plus",
    ],
    common: {
      chipset: {
        value:
          "Snapdragon 8 Gen 3 for Galaxy / Exynos 2400 (varies by device/market)",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "256 / 512 GB",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "50 MP main f/1.8; 12 MP ultrawide f/2.2; 10 MP telephoto f/2.4; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x true optical; 2x optical-quality crop",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "4900 mAh typical",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "45 W wired; manufacturer up to 65% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.7-inch QHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "1–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "2,600 nits advertised peak",
        source:
          "https://www.samsung.com/ae/support/mobile-devices/what-improvements-have-been-made-in-the-display-of-the-new-galaxy-s24-series/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 14 / One UI 6.1 at launch",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "7 OS generations + 7 years security from launch",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value: "Knox / Knox Vault; Auto Blocker and Galaxy AI privacy controls",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "158.5 × 75.9 × 7.7 mm; 196 g Sub6 / 197 g mmWave",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E; Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S926U",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Gen 3 for Galaxy",
          source:
            "https://news.samsung.com/us/enter-new-era-of-mobile-ai-samsung-galaxy-s24-series/?na=s",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/us/enter-new-era-of-mobile-ai-samsung-galaxy-s24-series/?na=s",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S926B",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-s/galaxy-s24-plus-onyx-black-256gb-sm-s926bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Exynos 2400",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-s/galaxy-s24-plus-onyx-black-256gb-sm-s926bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/uk/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S926B",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Exynos 2400",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        sim: {
          value: "Dual Nano-SIM or Nano-SIM + eSIM",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        network: {
          value: "5G and LTE supported",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS24ULTRA",
    id: "SAMSUNG-GALAXYS24ULTRA",
    slug: "galaxy-s24-ultra",
    name: "Galaxy S24 Ultra",
    year: 2024,
    tier: "S Ultra",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-s24-series-is-now-available-worldwide",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS24ULTRA",
      "galaxy-s24-ultra",
      "samsung-galaxy-s24-ultra",
    ],
    common: {
      chipset: {
        value: "Snapdragon 8 Gen 3 for Galaxy",
        source:
          "https://news.samsung.com/us/enter-new-era-of-mobile-ai-samsung-galaxy-s24-series/?na=s",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "256 / 512 GB / 1 TB",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "200 MP main f/1.7; 12 MP ultrawide f/2.2; 10 MP 3x f/2.4; 50 MP 5x f/3.4; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x and 5x true optical; 2x and 10x optical-quality sensor crop",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "45 W wired; manufacturer up to 65% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.8-inch QHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "1–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "2,600 nits advertised peak",
        source:
          "https://www.samsung.com/ae/support/mobile-devices/what-improvements-have-been-made-in-the-display-of-the-new-galaxy-s24-series/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 14 / One UI 6.1 at launch",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "7 OS generations + 7 years security from launch",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value: "Knox / Knox Vault; Auto Blocker and Galaxy AI privacy controls",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "162.3 × 79 × 8.6 mm; 232 g Sub6 / 233 g mmWave",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7; Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      sPen: {
        value: "Integrated S Pen with Bluetooth Air Actions",
        source:
          "https://www.samsung.com/us/support/answer/ANS10003221/?msockid=3f2a69f342fb6d9d0e617fad43516c35",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Specific remotely triggered functions removed from S25 and S26; pen writing retained",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S928U",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Gen 3 for Galaxy",
          source:
            "https://news.samsung.com/us/enter-new-era-of-mobile-ai-samsung-galaxy-s24-series/?na=s",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/us/enter-new-era-of-mobile-ai-samsung-galaxy-s24-series/?na=s",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S928B",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Gen 3 for Galaxy",
          source:
            "https://news.samsung.com/uk/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/uk/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S928B",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Gen 3 for Galaxy",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        sim: {
          value: "Dual Nano-SIM or Nano-SIM + eSIM",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        network: {
          value: "5G and LTE supported",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s24-ultra-galaxy-s24-plus-galaxy-s24/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS25",
    id: "galaxy-s25",
    slug: "galaxy-s25",
    name: "Galaxy S25",
    year: 2025,
    tier: "S Standard",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-s25-series-arrives-worldwide",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYS25", "galaxy-s25", "samsung-galaxy-s25"],
    common: {
      chipset: {
        value: "Snapdragon 8 Elite for Galaxy",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "128 / 256 / 512 GB (global options)",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "50 MP main f/1.8; 12 MP ultrawide f/2.2; 10 MP telephoto f/2.4; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x true optical; 2x optical-quality crop",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "4000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "25 W wired; manufacturer up to 50% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.2-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "1–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "2,600 nits advertised peak",
        source:
          "https://www.samsung.com/us/smartphones/galaxy-s25-ultra/compare/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 15 / One UI 7 at launch",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "7 OS generations + 7 years security from launch",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value:
          "Knox Vault, Personal Data Engine, post-quantum cryptography and Knox Matrix dashboard",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "146.9 × 70.5 × 7.2 mm; 162 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7; Bluetooth 5.4",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      videoCapability: {
        value: "10-bit HDR recording default; Galaxy Log available",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch capability; exact app/firmware/region may vary",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S931U",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-galaxy-s25-series-sets-standard-of-ai-phone-true-ai-companion-unpacked2025/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-s25-series-sets-standard-of-ai-phone-true-ai-companion-unpacked2025/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S931B",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion?trk=public_post_comment-text",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "128 / 256 GB / 512 GB",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion?trk=public_post_comment-text",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S931B",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        sim: {
          value: "Dual Nano-SIM or Nano-SIM + eSIM; dual eSIM also listed",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        network: {
          value: "5G and LTE supported",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS25+",
    id: "SAMSUNG-GALAXYS25PLUS",
    slug: "galaxy-s25-plus",
    name: "Galaxy S25+",
    year: 2025,
    tier: "S Plus",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-s25-series-arrives-worldwide",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS25+",
      "SAMSUNG-GALAXYS25PLUS",
      "galaxy-s25-plus",
      "samsung-galaxy-s25-plus",
    ],
    common: {
      chipset: {
        value: "Snapdragon 8 Elite for Galaxy",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "256 / 512 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "50 MP main f/1.8; 12 MP ultrawide f/2.2; 10 MP telephoto f/2.4; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x true optical; 2x optical-quality crop",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "4900 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "45 W wired; manufacturer up to 65% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.7-inch QHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "1–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "2,600 nits advertised peak",
        source:
          "https://www.samsung.com/us/smartphones/galaxy-s25-ultra/compare/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 15 / One UI 7 at launch",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "7 OS generations + 7 years security from launch",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value:
          "Knox Vault, Personal Data Engine, post-quantum cryptography and Knox Matrix dashboard",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "158.4 × 75.8 × 7.3 mm; 190 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7; Bluetooth 5.4",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      videoCapability: {
        value: "10-bit HDR recording default; Galaxy Log available",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch capability; exact app/firmware/region may vary",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S936U",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-galaxy-s25-series-sets-standard-of-ai-phone-true-ai-companion-unpacked2025/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-s25-series-sets-standard-of-ai-phone-true-ai-companion-unpacked2025/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S936B",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion?trk=public_post_comment-text",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion?trk=public_post_comment-text",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S936B",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        sim: {
          value: "Dual Nano-SIM or Nano-SIM + eSIM; dual eSIM also listed",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        network: {
          value: "5G and LTE supported",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS25ULTRA",
    id: "SAMSUNG-GALAXYS25ULTRA",
    slug: "galaxy-s25-ultra",
    name: "Galaxy S25 Ultra",
    year: 2025,
    tier: "S Ultra",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-s25-series-arrives-worldwide",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS25ULTRA",
      "galaxy-s25-ultra",
      "samsung-galaxy-s25-ultra",
    ],
    common: {
      chipset: {
        value: "Snapdragon 8 Elite for Galaxy",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "256 / 512 GB / 1 TB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "200 MP main f/1.7; 50 MP ultrawide f/1.9; 10 MP 3x f/2.4; 50 MP 5x f/3.4; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x and 5x true optical; 2x and 10x optical-quality sensor crop",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "45 W wired; manufacturer up to 65% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.9-inch QHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "1–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "2,600 nits advertised peak",
        source:
          "https://www.samsung.com/us/smartphones/galaxy-s25-ultra/compare/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 15 / One UI 7 at launch",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "7 OS generations + 7 years security from launch",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value:
          "Knox Vault, Personal Data Engine, post-quantum cryptography and Knox Matrix dashboard",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "162.8 × 77.6 × 8.2 mm; 218 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7; Bluetooth 5.4",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      sPen: {
        value: "Integrated S Pen; no Bluetooth Air Actions",
        source:
          "https://www.samsung.com/us/support/answer/ANS10003221/?msockid=3f2a69f342fb6d9d0e617fad43516c35",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Specific remotely triggered functions removed from S25 and S26; pen writing retained",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      videoCapability: {
        value: "10-bit HDR recording default; Galaxy Log available",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch capability; exact app/firmware/region may vary",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S938U",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-galaxy-s25-series-sets-standard-of-ai-phone-true-ai-companion-unpacked2025/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-s25-series-sets-standard-of-ai-phone-true-ai-companion-unpacked2025/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S938B",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion?trk=public_post_comment-text",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion?trk=public_post_comment-text",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S938B",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        sim: {
          value: "Dual Nano-SIM or Nano-SIM + eSIM; dual eSIM also listed",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        network: {
          value: "5G and LTE supported",
          source:
            "https://www.samsung.com/de/support/mobile-devices/what-are-the-differences-between-the-galaxy-s25-ultra-s25-plus-and-s25/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS26",
    id: "galaxy-s26",
    slug: "galaxy-s26",
    name: "Galaxy S26",
    year: 2026,
    tier: "S Standard",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYS26", "galaxy-s26", "samsung-galaxy-s26"],
    common: {
      chipset: {
        value:
          "Snapdragon 8 Elite Gen 5 for Galaxy / Exynos 2600 (varies by device/market)",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "256 / 512 GB",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "50 MP main f/1.8; 12 MP ultrawide f/2.2; 10 MP telephoto f/2.4; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x true optical; 2x optical-quality crop",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "4300 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "25 W wired; manufacturer up to 55% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.3-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "1–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "2,600 nits advertised peak",
        source: "https://www.samsung.com/us/smartphones/galaxy-s26/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 16 / One UI 8.5 at launch",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "7 OS generations + 7 years security from launch",
        source:
          "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value:
          "Knox Vault, KEEP app-level encryption, Knox Matrix PQC eSIM-transfer protection",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "149.6 × 71.7 × 7.2 mm; 167 g Sub6",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7; Bluetooth 5.4",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S942U",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite Gen 5 for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S942B",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Exynos 2600",
          source:
            "https://www.samsung.com/uk/support/mobile-devices/what-are-the-differences-between-the-galaxy-s26-and-s25-series/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://www.samsung.com/uk/support/mobile-devices/what-are-the-differences-between-the-galaxy-s26-and-s25-series/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S942B",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Exynos 2600",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        sim: {
          value: "Dual Nano-SIM or Nano-SIM + eSIM; dual eSIM also listed",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        network: {
          value: "5G and LTE supported",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS26+",
    id: "SAMSUNG-GALAXYS26PLUS",
    slug: "galaxy-s26-plus",
    name: "Galaxy S26+",
    year: 2026,
    tier: "S Plus",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS26+",
      "SAMSUNG-GALAXYS26PLUS",
      "galaxy-s26-plus",
      "samsung-galaxy-s26-plus",
    ],
    common: {
      chipset: {
        value:
          "Snapdragon 8 Elite Gen 5 for Galaxy / Exynos 2600 (varies by device/market)",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "256 / 512 GB",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "50 MP main f/1.8; 12 MP ultrawide f/2.2; 10 MP telephoto f/2.4; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x true optical; 2x optical-quality crop",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "4900 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "45 W wired; manufacturer up to 69% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.7-inch QHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "1–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "2,600 nits advertised peak",
        source: "https://www.samsung.com/us/smartphones/galaxy-s26/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 16 / One UI 8.5 at launch",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "7 OS generations + 7 years security from launch",
        source:
          "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value:
          "Knox Vault, KEEP app-level encryption, Knox Matrix PQC eSIM-transfer protection",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "158.4 × 75.8 × 7.3 mm; 190 g",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7; Bluetooth 6.0",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S947U",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite Gen 5 for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S947B",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Exynos 2600",
          source:
            "https://www.samsung.com/uk/support/mobile-devices/what-are-the-differences-between-the-galaxy-s26-and-s25-series/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://www.samsung.com/uk/support/mobile-devices/what-are-the-differences-between-the-galaxy-s26-and-s25-series/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S947B",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Exynos 2600",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        sim: {
          value: "Dual Nano-SIM or Nano-SIM + eSIM; dual eSIM also listed",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        network: {
          value: "5G and LTE supported",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS26ULTRA",
    id: "SAMSUNG-GALAXYS26ULTRA",
    slug: "galaxy-s26-ultra",
    name: "Galaxy S26 Ultra",
    year: 2026,
    tier: "S Ultra",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS26ULTRA",
      "galaxy-s26-ultra",
      "samsung-galaxy-s26-ultra",
    ],
    common: {
      chipset: {
        value: "Snapdragon 8 Elite Gen 5 for Galaxy",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "12 / 16 GB by configuration",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "256 / 512 GB / 1 TB",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "200 MP main f/1.4; 50 MP ultrawide f/1.9; 10 MP 3x f/2.4; 50 MP 5x f/2.9; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x and 5x true optical; 2x and 10x optical-quality sensor crop",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "60 W wired; manufacturer up to 75% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.9-inch QHD+; switchable Privacy Display Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "1–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "2,600 nits advertised peak",
        source: "https://www.samsung.com/sg/smartphones/galaxy-s26-ultra/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 16 / One UI 8.5 at launch",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "7 OS generations + 7 years security from launch",
        source:
          "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value:
          "Knox Vault, KEEP app-level encryption, Knox Matrix PQC eSIM-transfer protection",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "163.6 × 78.1 × 7.9 mm; 214 g",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7; Bluetooth 6.0",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      sPen: {
        value: "Integrated S Pen; no Bluetooth Air Actions",
        source:
          "https://www.samsung.com/us/support/answer/ANS10003221/?msockid=3f2a69f342fb6d9d0e617fad43516c35",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Specific remotely triggered functions removed from S25 and S26; pen writing retained",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      privacyDisplay: {
        value: "Built-in selectable viewing-angle privacy feature",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Manufacturer capability; not a guarantee against every viewing angle or capture",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      magnetCharging: {
        value: "Official magnet case integrates magnets for Qi2 alignment",
        source:
          "https://www.samsung.com/uk/business/mobile-accessories/galaxy-s26-ultra-slim-magnet-case-black-ef-ss948cbegww/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Do not infer magnets built into naked phone; accessory is separate",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      videoCapability: {
        value: "Rear 4K 120fps in Pro Video; 8K 30fps; front 4K 60fps",
        source:
          "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Recording modes, not independent video quality; 4K120 not assumed unique",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S948U",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite Gen 5 for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S948B",
          source:
            "https://www.samsung.com/global/sustainability/policy-file/AYVhR1k6BicAIx95/LCA%20Results%20for%20Smartphones.pdf#page=2",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite Gen 5 for Galaxy",
          source:
            "https://news.samsung.com/uk/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://www.samsung.com/uk/support/mobile-devices/what-are-the-differences-between-the-galaxy-s26-and-s25-series/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S948B",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Elite Gen 5 for Galaxy",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        sim: {
          value: "Dual Nano-SIM or Nano-SIM + eSIM; dual eSIM also listed",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        network: {
          value: "5G and LTE supported",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-s26-ultra-vs-galaxy-s26plus-vs-galaxy-s26/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYA555G",
    id: "SAMSUNG-GALAXYA555G",
    slug: "galaxy-a55-5g",
    name: "Galaxy A55 5G",
    year: 2024,
    tier: "A5x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA555G", "galaxy-a55-5g", "samsung-galaxy-a55-5g"],
    common: {
      ram: {
        value: "8 / 12 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.6-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 12 MP UW + 5 MP macro; 32 MP front",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "161.1 × 77.4 × 8.2 mm; 213 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 14 / One UI 6.1",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "4 OS generations; 5 years security",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP67",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/in/samsung-launches-galaxy-a55-5g-and-galaxy-a35-5g-with-flagship-like-camera-innovations-and-samsung-knox-vault-protection",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      UK: {
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/uk/galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local source-specific facts; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYA565G",
    id: "SAMSUNG-GALAXYA565G",
    slug: "galaxy-a56-5g",
    name: "Galaxy A56 5G",
    year: 2025,
    tier: "A5x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g-are-now-available-worldwide",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA565G", "galaxy-a56-5g", "samsung-galaxy-a56-5g"],
    common: {
      chipset: {
        value: "Exynos 1580",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 / 12 GB",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 12 MP UW + 5 MP macro; 12 MP front",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "162.2 × 77.5 × 7.4 mm; 198 g",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 15 / One UI 7",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP67",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "45 W wired",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g-are-now-available-worldwide",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/us/samsung-new-galaxy-a56-a36-a26-5g-marks-step-forward-with-ai-for-everyone/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local source-specific facts; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYA365G",
    id: "SAMSUNG-GALAXYA365G",
    slug: "galaxy-a36-5g",
    name: "Galaxy A36 5G",
    year: 2025,
    tier: "A3x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g-are-now-available-worldwide",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA365G", "galaxy-a36-5g", "samsung-galaxy-a36-5g"],
    common: {
      chipset: {
        value: "Snapdragon 6 Gen 3",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "6 / 8 / 12 GB",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 8 MP UW + 5 MP macro; 12 MP front",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "162.9 × 78.2 × 7.4 mm; 195 g",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 15 / One UI 7",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP67",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "45 W wired",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g-are-now-available-worldwide",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "ONOCRA-SAMSUNG-GALAXY-A26-5G",
    id: "ONOCRA-SAMSUNG-GALAXY-A26-5G",
    slug: "galaxy-a26-5g",
    name: "Galaxy A26 5G",
    year: 2025,
    tier: "A2x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g-are-now-available-worldwide",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "ONOCRA-SAMSUNG-GALAXY-A26-5G",
      "galaxy-a26-5g",
      "samsung-galaxy-a26-5g",
    ],
    common: {
      ram: {
        value: "6 / 8 GB",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 8 MP UW + 2 MP macro; 13 MP front",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "164 × 77.5 × 7.7 mm; 200 g",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 15 / One UI 7",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP67",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g-are-now-available-worldwide",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA04",
    id: "galaxy-a04",
    slug: "galaxy-a04",
    name: "Galaxy A04",
    year: 2022,
    tier: "A0x LTE",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA04", "galaxy-a04", "samsung-galaxy-a04"],
    common: {
      ram: {
        value: "4 GB",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "64 / 128 GB",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.5-inch HD+",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main + depth; 5 MP front",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "In-box Type-C charger; wattage not stated",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA04E",
    id: "galaxy-a04e",
    slug: "galaxy-a04e",
    name: "Galaxy A04e",
    year: 2022,
    tier: "A0x e",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA04E", "galaxy-a04e", "samsung-galaxy-a04e"],
    common: {
      ram: {
        value: "3 / 4 GB",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "32 / 64 / 128 GB",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.5-inch HD+",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "13 MP main + depth; 5 MP front",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "In-box Type-C charger; wattage not stated",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/in/samsung-expands-entry-segment-portfolio-with-galaxy-a04-and-galaxy-a04e-fast-performance-with-up-to-8gb-ram-with-ram-plus-and-50mp-camera",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA04S",
    id: "galaxy-a04s",
    slug: "galaxy-a04s",
    name: "Galaxy A04s",
    year: 2022,
    tier: "A0x s",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA04S", "galaxy-a04s", "samsung-galaxy-a04s"],
    common: {
      chipset: {
        value: "Exynos 850",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "3 GB",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "32 GB",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.5-inch HD+ PLS LCD",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main + 2 MP depth + 2 MP macro; 5 MP front",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "15 W wired",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "164.7 × 76.7 × 9.1 mm; 195 g",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12 / One UI 4.1",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      UK: {
        chipset: {
          value: "Exynos 850",
          source:
            "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local source-specific facts; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "32 GB",
          source:
            "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local source-specific facts; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYA13LTE",
    id: "galaxy-a13-lte",
    slug: "galaxy-a13-lte",
    name: "Galaxy A13 LTE",
    year: 2022,
    tier: "A1x LTE",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYA13LTE",
      "galaxy-a13-lte",
      "samsung-galaxy-a13-lte",
    ],
    common: {
      chipset: {
        value: "Exynos 850",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.6-inch FHD+",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main, quad rear; 8 MP front",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA235G",
    id: "galaxy-a23-5g",
    slug: "galaxy-a23-5g",
    name: "Galaxy A23 5G",
    year: 2022,
    tier: "A2x 5G",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA235G", "galaxy-a23-5g", "samsung-galaxy-a23-5g"],
    common: {
      chipset: {
        value: "Snapdragon 695 5G",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "4 GB",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "64 GB",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.6-inch FHD+ PLS LCD",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50 MP main OIS + 2 MP depth + 2 MP macro; 8 MP front; UW omitted in UK release table",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "165.4 × 76.9 × 8.4 mm; 197 g",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12 / One UI 4.1",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      UK: {
        chipset: {
          value: "Snapdragon 695 5G",
          source:
            "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local source-specific facts; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "64 GB",
          source:
            "https://news.samsung.com/uk/samsung-welcomes-two-new-additions-to-the-a-series-the-a04s-and-the-a23-5g",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local source-specific facts; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYA23LTE",
    id: "galaxy-a23-lte",
    slug: "galaxy-a23-lte",
    name: "Galaxy A23 LTE",
    year: 2022,
    tier: "A2x LTE",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYA23LTE",
      "galaxy-a23-lte",
      "samsung-galaxy-a23-lte",
    ],
    common: {
      chipset: {
        value: "Snapdragon 680 4G",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "6 / 8 GB",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.6-inch FHD+",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS, quad rear",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA335G",
    id: "galaxy-a33-5g",
    slug: "galaxy-a33-5g",
    name: "Galaxy A33 5G",
    year: 2022,
    tier: "A3x 5G",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA335G", "galaxy-a33-5g", "samsung-galaxy-a33-5g"],
    common: {
      ram: {
        value: "6 / 8 GB",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.4-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "48 MP main OIS + 8 MP UW + 5 MP macro + 2 MP depth; 13 MP front",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "159.7 × 74 × 8.1 mm; 186 g",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12 / One UI 4.1",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "4 OS generations; 5 years security",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Global policy states 4 OS / 5 security; India launch reports 3 OS / 4 security; confirm regional scope before scoring.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP67",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Exynos 1280",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA535G",
    id: "galaxy-a53-5g",
    slug: "galaxy-a53-5g",
    name: "Galaxy A53 5G",
    year: 2022,
    tier: "A5x 5G",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA535G", "galaxy-a53-5g", "samsung-galaxy-a53-5g"],
    common: {
      ram: {
        value: "6 / 8 GB",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.5-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "64 MP main OIS + 12 MP UW + 5 MP macro + 5 MP depth; 32 MP front",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "159.6 × 74.8 × 8.1 mm; 189 g",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12 / One UI 4.1",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "4 OS generations; 5 years security",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP67",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Exynos 1280",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/galaxy-a53-5g-and-galaxy-a33-5g-awesome-mobile-experiences-open-to-everyone",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA735G",
    id: "galaxy-a73-5g",
    slug: "galaxy-a73-5g",
    name: "Galaxy A73 5G",
    year: 2022,
    tier: "A7x 5G",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA735G", "galaxy-a73-5g", "samsung-galaxy-a73-5g"],
    common: {
      chipset: {
        value: "Snapdragon 778G 5G",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Super AMOLED+",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "108 MP main OIS",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP67",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "7.6 mm thick",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "4 OS generations; 5 years security",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "800 nits (vendor stated)",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/in/samsung-revamps-galaxy-a-series-unveils-five-new-smartphones-in-india",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYS21FE5G",
    id: "galaxy-s21-fe-5g",
    slug: "galaxy-s21-fe-5g",
    name: "Galaxy S21 FE 5G",
    year: 2022,
    tier: "S FE",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/in/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS21FE5G",
      "galaxy-s21-fe-5g",
      "samsung-galaxy-s21-fe-5g",
    ],
    common: {
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "6 / 8 GB",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.4-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "155.7 × 74.5 × 7.9 mm; 177 g",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "12MP main OIS + 12MP ultrawide + 8MP tele; 32MP front",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "Up to 30x digital",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4500 mAh typical",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25W wired; 15W wireless; PowerShare",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12 / One UI 4",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Optical fingerprint; privacy dashboard",
        source:
          "https://news.samsung.com/global/meet-s21-fe-5g-flagship-smartphone-designed-for-fans-of-all-kinds",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 888 or Exynos 2100",
        source:
          "https://www.samsung.com/uk/support/mobile-devices/what-is-the-difference-between-the-galaxy-s21-fe-s21-s21-and-s20-fe/",
        scope: "Global; local variants separate",
        note: "Local variant not established.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Four OS generations; five years security updates",
        source:
          "https://news.samsung.com/us/samsung-galaxy-os-upgrade-one-ui-android-unpacked-2022/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYS22PLUS",
    id: "galaxy-s22-plus",
    slug: "galaxy-s22-plus",
    name: "Galaxy S22+",
    year: 2022,
    tier: "S Plus",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/global/after-record-breaking-preorders-samsung-announces-global-availability-of-new-galaxy-s22-series-and-galaxy-tab-s8-series",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS22PLUS",
      "galaxy-s22-plus",
      "samsung-galaxy-s22-plus",
    ],
    common: {
      chipset: {
        value: "4 nm processor; varies by country/carrier",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.6-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "48–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Corrected Samsung 11 Feb 2022 specification; prior 10 Hz claim not display hardware range.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "1750 nits advertised peak",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50 MP main OIS f/1.8; 12 MP ultrawide; 10 MP 3x telephoto OIS; 10 MP front",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4500 mAh typical (4370 rated)",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "45 W wired; 15 W wireless; Wireless PowerShare",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12 / One UI 4.1 at launch",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value:
          "Up to four Android OS generations; five years of security updates from launch",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox; Knox Vault",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "157.4 × 75.8 × 7.6 mm; 196 g (global)",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Global newsroom mass differs by 1 g from UK newsroom; retain source-specific weights.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E; Bluetooth 5.2",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; market and carrier dependent",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      inBox: {
        value: "Power adapter sold separately",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S906U",
          source:
            "https://image-us.samsung.com/SamsungUS/samsungbusiness/solutions/industries/government/msrp-price-sheets/march-2022/Samsung_HHP_MSRP_Price_File_March2022.pdf#page=1",
          scope: "US — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Gen 1",
          source:
            "https://image-us.samsung.com/SamsungUS/samsungbusiness/resources/pdfs/galaxy-smartphone-portfolio/Smartphones_Portfolio_Flyer-SEP22T.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/us/new-samsung-galaxy-s22-s22-deliver-revolutionary-camera-experiences-day-night/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S906B",
          source:
            "https://stg-images.samsung.com/is/content/samsung/assets/uk/hybris-icons/pdf/Uber-Eats-Longform-Terms-and-conditions-02.11.22.pdf#page=8",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/uk/new-samsung-galaxy-s22-and-s22-deliver-revolutionary-camera-experiences-day-and-night",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S906B",
          source:
            "https://images.samsung.com/is/content/samsung/assets/de/pdf/promotions/Disclaimer_PreOrder_GalaxyS22-Serie5G.pdf#page=3",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/de/samsung-gibt-nach-rekordvorbestellungen-weltweiten-verkaufsstart-der-neuen-galaxy-s22-serie-und-tab-s8-serie-bekannt",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      FR: {
        modelNumber: {
          value: "SM-S906B",
          source: "https://www.samsung.com/fr/support/model/SM-S906BZVDEUB/",
          scope: "FR — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      IT: {
        modelNumber: {
          value: "SM-S906B",
          source:
            "https://images.samsung.com/is/content/samsung/assets/it/shop/TC_Samsung_Piu_Valore_Galaxy_Foldable_e_Galaxy_S22_Shop.pdf#page=1",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      ES: {
        modelNumber: {
          value: "SM-S906B",
          source:
            "https://images.samsung.com/is/content/samsung/assets/es/docs/Bases-legales-promo-Galaxy-S22-Series-Samsung-Smart-TV-GEN-DEF.pdf#page=11",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS22",
    id: "galaxy-s22",
    slug: "galaxy-s22",
    name: "Galaxy S22",
    year: 2022,
    tier: "S Standard",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/global/after-record-breaking-preorders-samsung-announces-global-availability-of-new-galaxy-s22-series-and-galaxy-tab-s8-series",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYS22", "galaxy-s22", "samsung-galaxy-s22"],
    common: {
      chipset: {
        value: "4 nm processor; varies by country/carrier",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.1-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "48–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Corrected Samsung 11 Feb 2022 specification; prior 10 Hz claim not display hardware range.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "1300 nits advertised peak",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50 MP main OIS f/1.8; 12 MP ultrawide; 10 MP 3x telephoto OIS; 10 MP front",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "3700 mAh typical (3590 rated)",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired; 15 W wireless; Wireless PowerShare",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12 / One UI 4.1 at launch",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value:
          "Up to four Android OS generations; five years of security updates from launch",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox; Knox Vault",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "146.0 × 70.6 × 7.6 mm; 168 g (global)",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Global newsroom mass differs by 1 g from UK newsroom; retain source-specific weights.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6; Bluetooth 5.2",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; market and carrier dependent",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      inBox: {
        value: "Power adapter sold separately",
        source:
          "https://news.samsung.com/global/new-samsung-galaxy-s22-and-s22-plus-deliver-revolutionary-camera-experiences-day-and-night",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S901U",
          source:
            "https://image-us.samsung.com/SamsungUS/samsungbusiness/solutions/industries/government/msrp-price-sheets/march-2022/Samsung_HHP_MSRP_Price_File_March2022.pdf#page=1",
          scope: "US — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Gen 1",
          source:
            "https://image-us.samsung.com/SamsungUS/samsungbusiness/resources/pdfs/galaxy-smartphone-portfolio/Smartphones_Portfolio_Flyer-SEP22T.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/us/new-samsung-galaxy-s22-s22-deliver-revolutionary-camera-experiences-day-night/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S901B",
          source:
            "https://stg-images.samsung.com/is/content/samsung/assets/uk/hybris-icons/pdf/Uber-Eats-Longform-Terms-and-conditions-02.11.22.pdf#page=8",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/uk/new-samsung-galaxy-s22-and-s22-deliver-revolutionary-camera-experiences-day-and-night",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S901B",
          source:
            "https://images.samsung.com/is/content/samsung/assets/de/pdf/promotions/Disclaimer_PreOrder_GalaxyS22-Serie5G.pdf#page=3",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/de/samsung-gibt-nach-rekordvorbestellungen-weltweiten-verkaufsstart-der-neuen-galaxy-s22-serie-und-tab-s8-serie-bekannt",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      FR: {
        modelNumber: {
          value: "SM-S901B",
          source: "https://www.samsung.com/fr/support/model/SM-S901BZVGEUH/",
          scope: "FR — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      IT: {
        modelNumber: {
          value: "SM-S901B",
          source:
            "https://images.samsung.com/is/content/samsung/assets/it/shop/TC_Samsung_Piu_Valore_Galaxy_Foldable_e_Galaxy_S22_Shop.pdf#page=1",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      ES: {
        modelNumber: {
          value: "SM-S901B",
          source:
            "https://images.samsung.com/is/content/samsung/assets/es/docs/Bases-legales-promo-Galaxy-S22-Series-Samsung-Smart-TV-GEN-DEF.pdf#page=11",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS22ULTRA",
    id: "galaxy-s22-ultra",
    slug: "galaxy-s22-ultra",
    name: "Galaxy S22 Ultra",
    year: 2022,
    tier: "S Ultra",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/global/after-record-breaking-preorders-samsung-announces-global-availability-of-new-galaxy-s22-series-and-galaxy-tab-s8-series",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS22ULTRA",
      "galaxy-s22-ultra",
      "samsung-galaxy-s22-ultra",
    ],
    common: {
      chipset: {
        value: "4 nm processor; varies by country/carrier",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB (128 GB); 12 GB (256 GB / 512 GB / 1 TB)",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 / 512 GB / 1 TB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.8-inch QHD+ curved Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "1–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "1750 nits advertised peak",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "108 MP main OIS f/1.8; 12 MP ultrawide; 10 MP 3x and 10 MP 10x telephoto; 40 MP front",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x and 10x optical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical (4855 rated)",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "45 W wired; 15 W wireless; Wireless PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12 / One UI 4.1 at launch",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value:
          "Up to four Android OS generations; five years of security updates from launch",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox; Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "163.3 × 77.9 × 8.9 mm; 229 g (global)",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Global newsroom mass differs by 1 g from UK newsroom; retain source-specific weights.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E; Bluetooth 5.2",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; market and carrier dependent",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      inBox: {
        value: "Power adapter sold separately",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer launch specification; local variants and tested outcome not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      stylus: {
        value: "Integrated S Pen",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
        scope: "Manufacturer launch / source-specific",
        note: "Manufacturer specification; performance and local availability not inferred.",
        checkedAt: "2026-12-05",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S908U",
          source:
            "https://image-us.samsung.com/SamsungUS/samsungbusiness/solutions/industries/government/msrp-price-sheets/march-2022/Samsung_HHP_MSRP_Price_File_March2022.pdf#page=1",
          scope: "US — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Gen 1",
          source:
            "https://image-us.samsung.com/SamsungUS/samsungbusiness/resources/pdfs/galaxy-smartphone-portfolio/Smartphones_Portfolio_Flyer-SEP22T.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-s22-ultra-offers-ultimate-most-premium-s-series-experience-yet/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S908B",
          source:
            "https://stg-images.samsung.com/is/content/samsung/assets/uk/hybris-icons/pdf/Uber-Eats-Longform-Terms-and-conditions-02.11.22.pdf#page=8",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S908B",
          source:
            "https://images.samsung.com/is/content/samsung/assets/de/pdf/promotions/Disclaimer_PreOrder_GalaxyS22-Serie5G.pdf#page=3",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/de/samsung-gibt-nach-rekordvorbestellungen-weltweiten-verkaufsstart-der-neuen-galaxy-s22-serie-und-tab-s8-serie-bekannt",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      FR: {
        modelNumber: {
          value: "SM-S908B",
          source: "https://www.samsung.com/fr/support/model/SM-S908BDRDEUB/",
          scope: "FR — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      IT: {
        modelNumber: {
          value: "SM-S908B",
          source:
            "https://images.samsung.com/is/content/samsung/assets/it/shop/TC_Samsung_Piu_Valore_Galaxy_Foldable_e_Galaxy_S22_Shop.pdf#page=1",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      ES: {
        modelNumber: {
          value: "SM-S908B",
          source:
            "https://images.samsung.com/is/content/samsung/assets/es/docs/Bases-legales-promo-Galaxy-S22-Series-Samsung-Smart-TV-GEN-DEF.pdf#page=11",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local historical family code; exact retail SKU, SIM, bands and current stock not established. European chipset not generalized from sample.",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYXCOVER6PRO",
    id: "galaxy-xcover6-pro",
    slug: "galaxy-xcover6-pro",
    name: "Galaxy XCover6 Pro",
    year: 2022,
    tier: "XCover Pro",
    role: "Specialty / enterprise reference",
    identitySource:
      "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYXCOVER6PRO",
      "galaxy-xcover6-pro",
      "samsung-galaxy-xcover6-pro",
    ],
    common: {
      chipset: {
        value: "Snapdragon 778G 5G",
        source:
          "https://www.samsung.com/uk/business/smartphones/xcover/galaxy-xcover6-pro-sm-g736bzkdeeb/buy/",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "6 GB",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.6-inch FHD+ TFT",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Up to 120 Hz; 60 Hz standard",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main AF + 8 MP ultrawide; 13 MP front",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4050 mAh typical; user replaceable",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "15 W wired; POGO charging",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "4 additional OS generations; 5 years security",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "168.8 × 79.9 × 9.9 mm; 235 g",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E; Bluetooth 5.2; NFC",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      sim: {
        value: "Dual SIM; type and eSIM vary by market",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; exact regional bands vary",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ruggedTesting: {
        value: "MIL-STD-810H tested; device-specific laboratory conditions",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      glass: {
        value: "Corning Gorilla Glass Victus+",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      batteryReplaceability: {
        value: "User-replaceable battery; spare sold separately",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      pogoDock: {
        value: "POGO charging only; compatible dock separately sold",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      programmableKeys: {
        value: "XCover Key + Top Key",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dex: {
        value: "Wired DeX with compatible display",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      interface: {
        value: "USB-C 3.2",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      touch: {
        value:
          "Touch sensitivity for wet conditions/gloves; vendor limitations",
        source:
          "https://news.samsung.com/uk/secure-durable-and-built-for-the-modern-enterprise-meet-the-new-galaxy-xcover6-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-G736UZKEXAA — unlocked 128 GB",
          source:
            "https://image-us.samsung.com/SamsungUS/business/solutions/industries/government/msrp-price-sheets/07142025/Samsung-HHP-MSRP-Price-File-%28June-2025%29.pdf#page=1",
          scope: "US — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://image-us.samsung.com/SamsungUS/business/solutions/industries/government/msrp-price-sheets/07142025/Samsung-HHP-MSRP-Price-File-%28June-2025%29.pdf#page=1",
          scope: "US — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-G736BZKDEEB — 128 GB",
          source:
            "https://www.samsung.com/uk/business/smartphones/xcover/galaxy-xcover6-pro-sm-g736bzkdeeb/buy/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 778G 5G",
          source:
            "https://www.samsung.com/uk/business/smartphones/xcover/galaxy-xcover6-pro-sm-g736bzkdeeb/buy/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/uk/business/smartphones/xcover/galaxy-xcover6-pro-sm-g736bzkdeeb/buy/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-G736BZKDEEB — support identity",
          source: "https://www.samsung.com/de/support/model/SM-G736BZKDEEB/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      FR: {
        modelNumber: {
          value: "SM-G736BZKDEEB — Enterprise Edition 128 GB",
          source:
            "https://www.samsung.com/fr/business/smartphones/xcover/galaxy-xcover6-pro-entreprise-edition-sm-g736bzkdeeb/buy/",
          scope: "FR — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/fr/business/smartphones/xcover/galaxy-xcover6-pro-entreprise-edition-sm-g736bzkdeeb/buy/",
          scope: "FR — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      IT: {
        modelNumber: {
          value: "SM-G736BZKDEEE — local business identity",
          source:
            "https://www.samsung.com/it/business/smartphones/xcover/galaxy-xcover6-pro-sm-g736bzkdeee/",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      ES: {
        modelNumber: {
          value: "SM-G736BZKDEEB — local business identity",
          source:
            "https://www.samsung.com/es/business/smartphones/xcover/galaxy-xcover6-pro-sm-g736bzkdeeb/",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFLIP4",
    id: "galaxy-z-flip4",
    slug: "galaxy-z-flip4",
    name: "Galaxy Z Flip4",
    year: 2022,
    tier: "Z Flip",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/us/samsung-galaxy-z-flip4-galaxy-z-fold4-unpacked-2022-most-versatile-smartphones/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFLIP4",
      "galaxy-z-flip4",
      "samsung-galaxy-z-flip4",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 8+ Gen 1",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 / 512 GB",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch 2640 × 1080 main; 1.9-inch 260 × 512 cover",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main 1–120 Hz; cover refresh not established",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 84.9 × 71.9 × 15.9–17.1 mm; unfolded 165.2 × 71.9 × 6.9 mm; 187 g",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "12 MP main OIS + 12 MP ultrawide; 10 MP front; no dedicated telephoto",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "3700 mAh typical",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired; vendor up to 50% / 30 min; wireless and PowerShare",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12 / One UI 4.1.1",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6 (802.11ax) / Bluetooth 5.2",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IPX8; no dust rating",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "No dedicated telephoto",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Four OS generations; five years security",
        source:
          "https://news.samsung.com/us/samsung-galaxy-os-upgrade-one-ui-android-unpacked-2022/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      sim: {
        value: "One nano SIM + eSIM",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Global configuration only; carrier and local model support may vary.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      formFactor: {
        value: "1.9-inch cover; FlexCam",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        chipset: {
          value: "Snapdragon 8+ Gen 1",
          source:
            "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 / 512 GB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-z-flip4-galaxy-z-fold4-unpacked-2022-most-versatile-smartphones/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFOLD4",
    id: "galaxy-z-fold4",
    slug: "galaxy-z-fold4",
    name: "Galaxy Z Fold4",
    year: 2022,
    tier: "Z Fold",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/us/samsung-galaxy-z-flip4-galaxy-z-fold4-unpacked-2022-most-versatile-smartphones/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFOLD4",
      "galaxy-z-fold4",
      "samsung-galaxy-z-fold4",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 8+ Gen 1",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 / 512 GB / 1 TB",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "7.6-inch 2176 × 1812 main; 6.2-inch 2316 × 904 cover",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main 1–120 Hz; cover 48–120 Hz",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 155.1 × 67.1 × 14.2–15.8 mm; unfolded 155.1 × 130.1 × 6.3 mm; 263 g",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50 MP main OIS + 12 MP ultrawide + 10 MP 3x optical telephoto OIS; 10 MP cover; 4 MP under-display",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4400 mAh typical",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired; wireless and PowerShare",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 12L / One UI 4.1.1",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E / Bluetooth 5.2",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IPX8; no dust rating",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Four OS generations; five years security updates",
        source:
          "https://news.samsung.com/us/samsung-galaxy-os-upgrade-one-ui-android-unpacked-2022/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      stylus: {
        value: "Main screen supports S Pen Fold Edition / Pro",
        source:
          "https://www.samsung.com/us/support/answer/ANS10003226/?msockid=05540fc70de2622d14e219700ccd635f",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        chipset: {
          value: "Snapdragon 8+ Gen 1",
          source:
            "https://news.samsung.com/global/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-z-flip4-galaxy-z-fold4-unpacked-2022-most-versatile-smartphones/",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYA05",
    id: "galaxy-a05",
    slug: "galaxy-a05",
    name: "Galaxy A05",
    year: 2023,
    tier: "A0x LTE",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/ph/awesome-within-reach-the-new-samsung-galaxy-a05-and-a05s-are-now-available-starting-p5690",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA05", "galaxy-a05", "samsung-galaxy-a05"],
    common: {
      chipset: {
        value: "MediaTek Helio G85",
        source:
          "https://news.samsung.com/in/samsung-unveils-galaxy-a05-with-signature-galaxy-design-50-mp-camera-and-large-display-at-inr-9999",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "6 GB",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch HD+",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP + 2 MP; 8 MP front",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "2 OS generations; 4 years security",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/ph/awesome-within-reach-the-new-samsung-galaxy-a05-and-a05s-are-now-available-starting-p5690",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA05S",
    id: "galaxy-a05s",
    slug: "galaxy-a05s",
    name: "Galaxy A05s",
    year: 2023,
    tier: "A0x s",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/ph/awesome-within-reach-the-new-samsung-galaxy-a05-and-a05s-are-now-available-starting-p5690",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA05S", "galaxy-a05s", "samsung-galaxy-a05s"],
    common: {
      chipset: {
        value: "Snapdragon 680",
        source:
          "https://news.samsung.com/in/samsung-unveils-galaxy-a05s-with-stylish-design-snapdragon-processor-and-up-to-12gb-ram",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "6 GB",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP + 2 MP + 2 MP; 13 MP front",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "2 OS generations; 4 years security",
        source:
          "https://news.samsung.com/my/samsung-galaxy-a05-and-a05s-the-ultimate-long-lasting-phone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/in/samsung-unveils-galaxy-a05s-with-stylish-design-snapdragon-processor-and-up-to-12gb-ram",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/ph/awesome-within-reach-the-new-samsung-galaxy-a05-and-a05s-are-now-available-starting-p5690",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA145G",
    id: "galaxy-a14-5g",
    slug: "galaxy-a14-5g",
    name: "Galaxy A14 5G",
    year: 2023,
    tier: "A1x 5G",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/sg/introducing-the-samsung-galaxy-a14-5g-delivering-an-awesome-experience-for-all",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA145G", "galaxy-a14-5g", "samsung-galaxy-a14-5g"],
    common: {
      storage: {
        value: "128 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/sg/introducing-the-samsung-galaxy-a14-5g-delivering-an-awesome-experience-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.6-inch FHD+",
        source:
          "https://news.samsung.com/sg/introducing-the-samsung-galaxy-a14-5g-delivering-an-awesome-experience-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/sg/introducing-the-samsung-galaxy-a14-5g-delivering-an-awesome-experience-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "Triple rear; 13 MP front",
        source:
          "https://news.samsung.com/sg/introducing-the-samsung-galaxy-a14-5g-delivering-an-awesome-experience-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/sg/introducing-the-samsung-galaxy-a14-5g-delivering-an-awesome-experience-for-all",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA155G",
    id: "galaxy-a15-5g",
    slug: "galaxy-a15-5g",
    name: "Galaxy A15 5G",
    year: 2023,
    tier: "A1x 5G",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA155G", "galaxy-a15-5g", "samsung-galaxy-a15-5g"],
    common: {
      chipset: {
        value: "MediaTek Dimensity 6100+",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.5-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main + 5 MP ultrawide + 2 MP macro; 13 MP front",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "800 nits Vision Booster",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA14LTE",
    id: "galaxy-a14-lte",
    slug: "galaxy-a14-lte",
    name: "Galaxy A14 LTE",
    year: 2023,
    tier: "A1x LTE",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/in/samsung-launches-galaxy-a14-with-premium-design-50mp-triple-camera-and-5000mah-battery-starting-at-just-inr-12999",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYA14LTE",
      "galaxy-a14-lte",
      "samsung-galaxy-a14-lte",
    ],
    common: {
      chipset: {
        value: "Exynos 850 (India)",
        source:
          "https://news.samsung.com/in/samsung-launches-galaxy-a14-with-premium-design-50mp-triple-camera-and-5000mah-battery-starting-at-just-inr-12999",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "4 GB",
        source:
          "https://news.samsung.com/in/samsung-launches-galaxy-a14-with-premium-design-50mp-triple-camera-and-5000mah-battery-starting-at-just-inr-12999",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "64 / 128 GB",
        source:
          "https://news.samsung.com/in/samsung-launches-galaxy-a14-with-premium-design-50mp-triple-camera-and-5000mah-battery-starting-at-just-inr-12999",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main + 5 MP UW + 2 MP macro; 13 MP front",
        source:
          "https://news.samsung.com/my/the-all-new-samsung-galaxy-a14-is-now-available-in-malaysia",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/in/samsung-launches-galaxy-a14-with-premium-design-50mp-triple-camera-and-5000mah-battery-starting-at-just-inr-12999",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "2 OS generations; 4 years security",
        source:
          "https://news.samsung.com/in/samsung-launches-galaxy-a14-with-premium-design-50mp-triple-camera-and-5000mah-battery-starting-at-just-inr-12999",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 13 / One UI 5",
        source:
          "https://news.samsung.com/in/samsung-launches-galaxy-a14-with-premium-design-50mp-triple-camera-and-5000mah-battery-starting-at-just-inr-12999",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/in/samsung-launches-galaxy-a14-with-premium-design-50mp-triple-camera-and-5000mah-battery-starting-at-just-inr-12999",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA15LTE",
    id: "galaxy-a15-lte",
    slug: "galaxy-a15-lte",
    name: "Galaxy A15 LTE",
    year: 2023,
    tier: "A1x LTE",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYA15LTE",
      "galaxy-a15-lte",
      "samsung-galaxy-a15-lte",
    ],
    common: {
      chipset: {
        value: "MediaTek Helio G99",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.5-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main + 5 MP ultrawide + 2 MP macro; 13 MP front",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "800 nits Vision Booster",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA255G",
    id: "galaxy-a25-5g",
    slug: "galaxy-a25-5g",
    name: "Galaxy A25 5G",
    year: 2023,
    tier: "A2x 5G",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA255G", "galaxy-a25-5g", "samsung-galaxy-a25-5g"],
    common: {
      chipset: {
        value: "Exynos 1280",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "6 / 8 GB",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.5-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 8 MP ultrawide + 2 MP macro; 13 MP front",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "1000 nits (manufacturer)",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/vn/samsung-galaxy-a15-va-galaxy-a25-5g-ra-mat-voi-thiet-ke-vien-noi-key-island-moi-va-man-hinh-super-amoled-muot-ma",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA24LTE",
    id: "galaxy-a24-lte",
    slug: "galaxy-a24-lte",
    name: "Galaxy A24 LTE",
    year: 2023,
    tier: "A2x LTE",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/za/samsung-redefines-awesome-with-the-latest-galaxy-a24-lte-device",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYA24LTE",
      "galaxy-a24-lte",
      "samsung-galaxy-a24-lte",
    ],
    common: {
      ram: {
        value: "4 GB",
        source:
          "https://news.samsung.com/za/samsung-redefines-awesome-with-the-latest-galaxy-a24-lte-device",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/za/samsung-redefines-awesome-with-the-latest-galaxy-a24-lte-device",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.5-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/za/samsung-redefines-awesome-with-the-latest-galaxy-a24-lte-device",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main + 5 MP ultrawide + 2 MP macro; 13 MP front",
        source:
          "https://news.samsung.com/za/samsung-redefines-awesome-with-the-latest-galaxy-a24-lte-device",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/za/samsung-redefines-awesome-with-the-latest-galaxy-a24-lte-device",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/za/samsung-redefines-awesome-with-the-latest-galaxy-a24-lte-device",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "One UI 5.1",
        source:
          "https://news.samsung.com/za/samsung-redefines-awesome-with-the-latest-galaxy-a24-lte-device",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/za/samsung-redefines-awesome-with-the-latest-galaxy-a24-lte-device",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA345G",
    id: "galaxy-a34-5g",
    slug: "galaxy-a34-5g",
    name: "Galaxy A34 5G",
    year: 2023,
    tier: "A3x 5G",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA345G", "galaxy-a34-5g", "samsung-galaxy-a34-5g"],
    common: {
      ram: {
        value: "6 / 8 GB",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.6-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "48 MP main OIS + 8 MP UW + 5 MP macro; 13 MP front",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "161.3 × 78.1 × 8.2 mm; 199 g",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 13 / One UI 5.1",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "4 OS generations; 5 years security",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP67",
        source:
          "https://news.samsung.com/in/samsung-launches-all-new-galaxy-a54-5g-and-a34-5g-with-stunning-design-and-trendy-colours",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/za/the-galaxy-a-series-lets-youth-bring-their-a-game-to-any-situation",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA545G",
    id: "galaxy-a54-5g",
    slug: "galaxy-a54-5g",
    name: "Galaxy A54 5G",
    year: 2023,
    tier: "A5x 5G",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA545G", "galaxy-a54-5g", "samsung-galaxy-a54-5g"],
    common: {
      ram: {
        value: "6 / 8 GB",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.4-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 12 MP UW + 5 MP macro; 32 MP front",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "158.2 × 76.7 × 8.2 mm; 202 g",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 13 / One UI 5.1",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "4 OS generations; 5 years security",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP67",
        source:
          "https://news.samsung.com/in/samsung-launches-all-new-galaxy-a54-5g-and-a34-5g-with-stunning-design-and-trendy-colours",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/za/the-galaxy-a-series-lets-youth-bring-their-a-game-to-any-situation",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/the-samsung-galaxy-a54-5g-and-galaxy-a34-5g-awesome-experiences-for-all",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYS23FE",
    id: "galaxy-s23-fe",
    slug: "galaxy-s23-fe",
    name: "Galaxy S23 FE",
    year: 2023,
    tier: "S FE",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYS23FE", "galaxy-s23-fe", "samsung-galaxy-s23-fe"],
    common: {
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.4-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "60 / 120 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "158 × 76.5 × 8.2 mm; 209 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50MP main OIS + 12MP ultrawide + 8MP 3x telephoto; 10MP front",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4500 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25W wired; wireless charging; PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 13 at launch",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Four OS generations; five years security",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E / Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Exynos 2200 or Snapdragon 8 Gen 1",
        source:
          "https://www.samsung.com/uk/support/mobile-devices/specifications-for-the-new-galaxy-s23-fe/",
        scope: "Global; local variants separate",
        note: "UK Exynos; US Snapdragon supported separately.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "1450 nits peak",
        source:
          "https://www.samsung.com/nz/business/smartphones/galaxy-s/galaxy-s24-fe-mint-128gb-sm-s721blgbxnz/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        chipset: {
          value: "Snapdragon 8 Gen 1",
          source:
            "https://news.samsung.com/us/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users/",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-s23-fe-galaxy-tab-s9-fe-and-galaxy-buds-fe-bring-standout-features-to-even-more-users/",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        chipset: {
          value: "Exynos 2200",
          source:
            "https://www.samsung.com/uk/support/mobile-devices/specifications-for-the-new-galaxy-s23-fe/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://www.samsung.com/uk/support/mobile-devices/specifications-for-the-new-galaxy-s23-fe/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S711B (family only)",
          source:
            "https://www.samsung.com/de/support/mobile-devices/comparison-between-the-galaxy-s24-fe-and-s23-fe/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS23PLUS",
    id: "galaxy-s23-plus",
    slug: "galaxy-s23-plus",
    name: "Galaxy S23+",
    year: 2023,
    tier: "S Plus",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/global/samsung-announces-global-launch-of-the-galaxy-s23-series",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS23PLUS",
      "galaxy-s23-plus",
      "samsung-galaxy-s23-plus",
    ],
    common: {
      chipset: {
        value: "Snapdragon 8 Gen 2 for Galaxy",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "256 / 512 GB",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "50 MP main f/1.8; 12 MP ultrawide f/2.2; 10 MP telephoto f/2.4; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x true optical",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "4700 mAh typical",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "45 W wired; manufacturer up to 65% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.6-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "48–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "1,750 nits advertised peak",
        source:
          "https://images.samsung.com/is/content/samsung/assets/global/ir/docs/2026_1Q_Interim_Report.pdf#page=182",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 13 / One UI 5.1 at launch",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "4 OS generations + 5 years security from launch",
        source:
          "https://news.samsung.com/us/samsung-new-galaxy-s23-series-take-passions-further-designed-premium-experience-today-beyond-unpacked-2023/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value: "Samsung Knox and Knox Vault",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "157.8 × 76.2 × 7.6 mm; 196 g",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E; Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S916U",
          source:
            "https://image-us.samsung.com/SamsungUS/samsungbusiness/solutions/industries/government/msrp-price-sheets/06052024/Samsung_HHP_MSRP_Price_File_May_2024.pdf#page=1",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-new-galaxy-s23-series-take-passions-further-designed-premium-experience-today-beyond-unpacked-2023/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S916B",
          source: "https://www.samsung.com/uk/support/model/SM-S916BZGDEUB/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://news.samsung.com/uk/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://www.samsung.com/de/mobile-phone-buying-guide/galaxy-s24-vs-s23/?msockid=23d6ff5e71ec6b9a0708e85870d26a8d",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS23",
    id: "galaxy-s23",
    slug: "galaxy-s23",
    name: "Galaxy S23",
    year: 2023,
    tier: "S Standard",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/global/samsung-announces-global-launch-of-the-galaxy-s23-series",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYS23", "galaxy-s23", "samsung-galaxy-s23"],
    common: {
      chipset: {
        value: "Snapdragon 8 Gen 2 for Galaxy",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "128 / 256 / 512 GB (global options)",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "50 MP main f/1.8; 12 MP ultrawide f/2.2; 10 MP telephoto f/2.4; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x true optical",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "3900 mAh typical",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "25 W wired; manufacturer up to 50% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.1-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "48–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "1,750 nits advertised peak",
        source:
          "https://images.samsung.com/is/content/samsung/assets/global/ir/docs/2026_1Q_Interim_Report.pdf#page=182",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 13 / One UI 5.1 at launch",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "4 OS generations + 5 years security from launch",
        source:
          "https://news.samsung.com/us/samsung-new-galaxy-s23-series-take-passions-further-designed-premium-experience-today-beyond-unpacked-2023/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value: "Samsung Knox and Knox Vault",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "146.3 × 70.9 × 7.6 mm; 168 g",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E; Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S911U",
          source:
            "https://image-us.samsung.com/SamsungUS/samsungbusiness/solutions/industries/government/msrp-price-sheets/06052024/Samsung_HHP_MSRP_Price_File_May_2024.pdf#page=1",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-new-galaxy-s23-series-take-passions-further-designed-premium-experience-today-beyond-unpacked-2023/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S911B",
          source: "https://www.samsung.com/uk/support/model/SM-S911BLGDEUB/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://news.samsung.com/uk/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://www.samsung.com/de/mobile-phone-buying-guide/galaxy-s24-vs-s23/?msockid=23d6ff5e71ec6b9a0708e85870d26a8d",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS23ULTRA",
    id: "galaxy-s23-ultra",
    slug: "galaxy-s23-ultra",
    name: "Galaxy S23 Ultra",
    year: 2023,
    tier: "S Ultra",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/global/samsung-announces-global-launch-of-the-galaxy-s23-series",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS23ULTRA",
      "galaxy-s23-ultra",
      "samsung-galaxy-s23-ultra",
    ],
    common: {
      chipset: {
        value: "Snapdragon 8 Gen 2 for Galaxy",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Exact country and model-code mapping needed; not a speed measurement",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ram: {
        value: "8 / 12 GB by market",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Available RAM may vary by storage/country; no local option implied",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      storage: {
        value: "256 / 512 GB / 1 TB",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Listed launch options; market and carrier selection may differ; not storage speed",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      cameras: {
        value:
          "200 MP main f/1.7; 12 MP ultrawide f/2.2; 10 MP 3x f/2.4; 10 MP 10x f/4.9; 12 MP front f/2.2",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Resolution and aperture only; no measured image-quality ranking",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      zoom: {
        value: "3x and 10x optical",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Optical-quality crop is not a native optical focal length",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Typical rated capacity, not tested runtime",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      charging: {
        value:
          "45 W wired; manufacturer up to 65% / ~30 min; wireless charging and reverse power share",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor controlled short-charge claim, adapter sold separately; not full-charge test",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      display: {
        value: "6.8-inch QHD+ curved Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Diagonal measured full rectangle; larger screen is a preference, not a score",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      refresh: {
        value: "1–120 Hz adaptive",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Supported dynamic range, not measured smoothness or energy use",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      brightness: {
        value: "1,750 nits advertised peak",
        source:
          "https://images.samsung.com/is/content/samsung/assets/global/ir/docs/2026_1Q_Interim_Report.pdf#page=182",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Peak marketing value; do not equate to full-screen/real outdoor tests",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      software: {
        value: "Android 13 / One UI 5.1 at launch",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch firmware only; actual current updates and feature availability may differ",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      support: {
        value: "4 OS generations + 5 years security from launch",
        source:
          "https://news.samsung.com/us/samsung-new-galaxy-s23-series-take-passions-further-designed-premium-experience-today-beyond-unpacked-2023/",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Vendor support commitment; not guaranteed exact patch date or current OS",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      security: {
        value: "Samsung Knox and Knox Vault",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Documented security capabilities; not proof of comparative security effectiveness",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      dimensions: {
        value: "163.4 × 78.1 × 8.9 mm; 234 g",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Launch dimensions; weight varies with market/antenna configuration",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E; Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Regional band/router support and accessory compatibility apply",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Controlled freshwater/dust test; water resistance is not permanent",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
      sPen: {
        value: "Integrated S Pen with Bluetooth Air Actions",
        source:
          "https://www.samsung.com/us/support/answer/ANS10003221/?msockid=3f2a69f342fb6d9d0e617fad43516c35",
        scope:
          "Global launch specification; regional configurations may differ",
        note: "Specific remotely triggered functions removed from S25 and S26; pen writing retained",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "DESCRIPTIVE ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S918U",
          source: "https://www.samsung.com/us/accessibility/mobile/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-new-galaxy-s23-series-take-passions-further-designed-premium-experience-today-beyond-unpacked-2023/",
          scope: "US — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S918B",
          source: "https://www.samsung.com/uk/support/model/SM-S918BZKLLTM/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://news.samsung.com/uk/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
          scope: "UK — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
      DE: {
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://www.samsung.com/de/mobile-phone-buying-guide/galaxy-s24-vs-s23/?msockid=23d6ff5e71ec6b9a0708e85870d26a8d",
          scope: "DE — recorded source configuration; not live availability",
          note: "Priority local evidence / exact retail SKU pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "BLOCKED",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFLIP5",
    id: "galaxy-z-flip5",
    slug: "galaxy-z-flip5",
    name: "Galaxy Z Flip5",
    year: 2023,
    tier: "Z Flip",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/us/samsung-galaxy-zflip5-zfold5-delivering-flexibility-versatility-without-compromise-unpacked-2023",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFLIP5",
      "galaxy-z-flip5",
      "samsung-galaxy-z-flip5",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 8 Gen 2 for Galaxy",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 / 512 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch 2640 × 1080 main; 3.4-inch 720 × 748 cover",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main 1–120 Hz; cover 60 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 85.1 × 71.9 × 15.1 mm; unfolded 165.1 × 71.9 × 6.9 mm; 187 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "12 MP main OIS + 12 MP ultrawide; 10 MP front; no dedicated telephoto",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "3700 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired; vendor up to 50% / 30 min; wireless and PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 13 / One UI 5.1.1",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E / Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IPX8; no dust rating",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "No dedicated telephoto",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Four OS generations; five years security",
        source:
          "https://news.samsung.com/us/samsung-galaxy-os-upgrade-one-ui-android-unpacked-2022/",
        scope: "Global; local variants separate",
        note: "Policy covers new Galaxy Z series; timing varies.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      sim: {
        value: "One nano SIM + eSIM",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Global configuration only; carrier and local model support may vary.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      formFactor: {
        value: "3.4-inch FlexWindow; redesigned Flex Hinge",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-zflip5-zfold5-delivering-flexibility-versatility-without-compromise-unpacked-2023",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFOLD5",
    id: "galaxy-z-fold5",
    slug: "galaxy-z-fold5",
    name: "Galaxy Z Fold5",
    year: 2023,
    tier: "Z Fold",
    role: "Predecessor / website reference",
    identitySource:
      "https://news.samsung.com/us/samsung-galaxy-zflip5-zfold5-delivering-flexibility-versatility-without-compromise-unpacked-2023",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFOLD5",
      "galaxy-z-fold5",
      "samsung-galaxy-z-fold5",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 8 Gen 2 for Galaxy",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 / 512 GB / 1 TB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "7.6-inch 2176 × 1812 main; 6.2-inch 2316 × 904 cover",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main 1–120 Hz; cover 48–120 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 154.9 × 67.1 × 13.4 mm; unfolded 154.9 × 129.9 × 6.1 mm; 253 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50 MP main OIS + 12 MP ultrawide + 10 MP 3x optical telephoto OIS; 10 MP cover; 4 MP under-display",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4400 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired; wireless and PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 13 / One UI 5.1.1",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E / Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IPX8; no dust rating",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Four OS generations; five years security updates",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "1750 nits main peak",
        source:
          "https://news.samsung.com/uk/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      stylus: {
        value: "Main screen supports S Pen Fold Edition / Pro",
        source:
          "https://www.samsung.com/us/support/answer/ANS10003226/?msockid=05540fc70de2622d14e219700ccd635f",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-zflip5-zfold5-delivering-flexibility-versatility-without-compromise-unpacked-2023",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        chipset: {
          value: "Snapdragon 8 Gen 2 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYA06",
    id: "galaxy-a06-lte",
    slug: "galaxy-a06-lte",
    name: "Galaxy A06",
    year: 2024,
    tier: "A0x LTE",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA06", "galaxy-a06-lte", "samsung-galaxy-a06-lte"],
    common: {
      chipset: {
        value: "MediaTek Helio G85",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "4 GB",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch HD+ PLS LCD",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "60 Hz",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP + 2 MP depth; 8 MP front",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "167.3 × 77.3 × 8.0 mm; 189 g",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      sim: {
        value: "2 nano-SIM + separate microSD (Malaysia)",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/my/stay-charged-stay-secure-with-the-all-new-galaxy-a06",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA165G",
    id: "galaxy-a16-5g",
    slug: "galaxy-a16-5g",
    name: "Galaxy A16 5G",
    year: 2024,
    tier: "A1x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA165G", "galaxy-a16-5g", "samsung-galaxy-a16-5g"],
    common: {
      cameras: {
        value: "50 MP main + 5 MP ultrawide; 13 MP front",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP54",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "7.9 mm thick",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA16LTE",
    id: "galaxy-a16-lte",
    slug: "galaxy-a16-lte",
    name: "Galaxy A16 LTE",
    year: 2024,
    tier: "A1x LTE",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYA16LTE",
      "galaxy-a16-lte",
      "samsung-galaxy-a16-lte",
    ],
    common: {
      cameras: {
        value: "50 MP main + 5 MP ultrawide; 13 MP front",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP54",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "7.9 mm thick",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/uk/samsung-introduces-the-galaxy-a16-series-featuring-two-new-devices",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA355G",
    id: "galaxy-a35-5g",
    slug: "galaxy-a35-5g",
    name: "Galaxy A35 5G",
    year: 2024,
    tier: "A3x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA355G", "galaxy-a35-5g", "samsung-galaxy-a35-5g"],
    common: {
      ram: {
        value: "6 / 8 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.6-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 8 MP UW + 5 MP macro; 13 MP front",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "161.7 × 78 × 8.2 mm; 209 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 14 / One UI 6.1",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "4 OS generations; 5 years security",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP67",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/in/samsung-launches-galaxy-a55-5g-and-galaxy-a35-5g-with-flagship-like-camera-innovations-and-samsung-knox-vault-protection",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      UK: {
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/uk/galaxy-a55-5g-and-galaxy-a35-5g-awesome-innovations-and-security-engineered-for-everyone",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local source-specific facts; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS24FE",
    id: "galaxy-s24-fe",
    slug: "galaxy-s24-fe",
    name: "Galaxy S24 FE",
    year: 2024,
    tier: "S FE",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYS24FE", "galaxy-s24-fe", "samsung-galaxy-s24-fe"],
    common: {
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Exynos 2400e",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 / 512 GB (global)",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "60 / 120 Hz",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "162 × 77.3 × 8.0 mm; 213 g",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50MP main OIS + 12MP ultrawide + 8MP 3x telephoto; 10MP front",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4700 mAh typical",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25W wired; wireless charging; PowerShare",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 14 / One UI 6.1",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Seven OS generations; seven years security",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E / Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "1900 nits peak",
        source:
          "https://www.samsung.com/nz/business/smartphones/galaxy-s/galaxy-s24-fe-mint-128gb-sm-s721blgbxnz/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox",
        source:
          "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S721UZKAXAA — 128 GB",
          source:
            "https://images.samsung.com/SamsungUS/business/solutions/industries/government/msrp-price-sheets/01152026/Samsung_HHP_MSRP_Price_File_%28December_2025%29.pdf#page=1",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2400e",
          source:
            "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/us/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users/",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        chipset: {
          value: "Exynos 2400e",
          source:
            "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/uk/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S721BLGGEUB — 256 GB",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s24-fe-mint-256gb-sm-s721blggeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2400e",
          source:
            "https://news.samsung.com/global/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s24-fe-mint-256gb-sm-s721blggeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        sim: {
          value: "Dual nano / nano+eSIM / dual eSIM",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s24-fe-mint-256gb-sm-s721blggeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        network: {
          value: "2G / 3G / LTE / 5G Sub-6; bands in local SKU page",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s24-fe-mint-256gb-sm-s721blggeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYXCOVER7",
    id: "galaxy-xcover7",
    slug: "galaxy-xcover7",
    name: "Galaxy XCover7",
    year: 2024,
    tier: "XCover Standard",
    role: "Specialty / enterprise reference",
    identitySource:
      "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYXCOVER7",
      "galaxy-xcover7",
      "samsung-galaxy-xcover7",
    ],
    common: {
      ram: {
        value: "6 GB",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB; microSD up to 1 TB",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.6-inch FHD+ TFT",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "60 Hz",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main; 5 MP front",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4050 mAh typical; user replaceable",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "15 W wired; POGO charging",
        source:
          "https://www.samsung.com/uk/smartphones/others/galaxy-xcover7-black-128gb-sm-g556bzkdeeb/",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "4 OS generations; 5 years security (UK product policy)",
        source:
          "https://www.samsung.com/uk/smartphones/others/galaxy-xcover7-black-128gb-sm-g556bzkdeeb/",
        scope: "Source-specific; local variants separate",
        note: "Swiss B2B schedule lists 8 OS and 8 security years; scope conflict retained separately, no universal endpoint inferred.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "169.0 × 80.1 × 10.2 mm; 240 g",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 14",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 5; Bluetooth 5.3; NFC",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox with Knox Vault",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      sim: {
        value: "Dual SIM: physical + eSIM, market dependent",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; exact regional bands vary",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ruggedTesting: {
        value: "MIL-STD-810H tested; device-specific laboratory conditions",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      glass: {
        value: "Corning Gorilla Glass Victus+",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      batteryReplaceability: {
        value: "User-replaceable battery; spare sold separately",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      pogoDock: {
        value: "POGO charging only; compatible dock separately sold",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      programmableKeys: {
        value: "XCover Key",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      interface: {
        value: "USB-C 2.0",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      touch: {
        value:
          "Touch sensitivity for wet conditions/gloves; no underwater touch",
        source:
          "https://news.samsung.com/global/introducing-the-galaxy-xcover7-galaxy-tab-active5-the-perfect-blend-of-durability-work-continuity-and-productivity-for-todays-enterprises",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      UK: {
        modelNumber: {
          value: "SM-G556BZKDEEB — 128 GB",
          source:
            "https://www.samsung.com/uk/smartphones/others/galaxy-xcover7-black-128gb-sm-g556bzkdeeb/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/uk/smartphones/others/galaxy-xcover7-black-128gb-sm-g556bzkdeeb/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-G556BZKDEEB — Enterprise Edition 128 GB",
          source:
            "https://www.samsung.com/de/business/smartphones/xcover/galaxy-xcover7-sm-g556bzkdeeb/buy/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/de/business/smartphones/xcover/galaxy-xcover7-sm-g556bzkdeeb/buy/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      FR: {
        modelNumber: {
          value: "SM-G556BZKDEEB — Enterprise Edition 128 GB",
          source:
            "https://www.samsung.com/fr/business/smartphones/xcover/galaxy-xcover7-enterprise-edition-sm-g556bzkdeeb/buy/",
          scope: "FR — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/fr/business/smartphones/xcover/galaxy-xcover7-enterprise-edition-sm-g556bzkdeeb/buy/",
          scope: "FR — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      IT: {
        modelNumber: {
          value: "SM-G556BZKDEEE — 128 GB",
          source:
            "https://www.samsung.com/it/smartphones/others/galaxy-xcover-7-black-128gb-sm-g556bzkdeee/",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/it/smartphones/others/galaxy-xcover-7-black-128gb-sm-g556bzkdeee/",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      ES: {
        modelNumber: {
          value: "SM-G556BZKDEEB — local business identity",
          source:
            "https://www.samsung.com/es/business/smartphones/xcover/galaxy-xcover7-sm-g556bzkdeeb/",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFLIP6",
    id: "galaxy-z-flip6",
    slug: "galaxy-z-flip6",
    name: "Galaxy Z Flip6",
    year: 2024,
    tier: "Z Flip",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights?trk=public_post_comment-text",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFLIP6",
      "galaxy-z-flip6",
      "samsung-galaxy-z-flip6",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 8 Gen 3 for Galaxy",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 / 512 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch 2640 × 1080 main; 3.4-inch 720 × 748 cover",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main 1–120 Hz; cover 60 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 85.1 × 71.9 × 14.9 mm; unfolded 165.1 × 71.9 × 6.9 mm; 187 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50 MP main OIS + 12 MP ultrawide; 10 MP front; no dedicated telephoto",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired; vendor up to 50% / 30 min; wireless and PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 14 / One UI 6.1.1",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E / Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP48; not dustproof",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "No dedicated telephoto",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Seven OS generations; seven years security",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "Cover HBM peak 1600 nits",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Main and cover measurements separate.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      sim: {
        value: "One nano SIM + multi eSIM",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Global configuration only; carrier and local model support may vary.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      formFactor: {
        value: "3.4-inch FlexWindow; enhanced camera and FlexCam",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        chipset: {
          value: "Snapdragon 8 Gen 3 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-z-fold6-flip6-buds3-series-elevate-galaxy-ai-new-heights-unpacked-2024/?r=true",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        chipset: {
          value: "Snapdragon 8 Gen 3 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-z-fold6-and-z-flip6-elevate-galaxy-ai-to-new-heights",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        chipset: {
          value: "Snapdragon 8 Gen 3 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/de/samsung-galaxy-z-fold6-und-z-flip6-schlagen-das-nachste-kapitel-von-galaxy-ai-auf",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFOLD6",
    id: "galaxy-z-fold6",
    slug: "galaxy-z-fold6",
    name: "Galaxy Z Fold6",
    year: 2024,
    tier: "Z Fold",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights?trk=public_post_comment-text",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFOLD6",
      "galaxy-z-fold6",
      "samsung-galaxy-z-fold6",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 8 Gen 3 for Galaxy",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 / 512 GB / 1 TB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "7.6-inch 2160 × 1856 main; 6.3-inch 2376 × 968 cover",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main and cover 1–120 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 153.5 × 68.1 × 12.1 mm; unfolded 153.5 × 132.6 × 5.6 mm; 239 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50 MP main OIS + 12 MP ultrawide + 10 MP 3x optical telephoto OIS; 10 MP cover; 4 MP under-display",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4400 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired; wireless and PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 14 / One UI 6.1.1",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E / Bluetooth 5.3",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP48; not dustproof",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Seven OS generations; seven years security",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "2600 nits main peak",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      stylus: {
        value: "Main screen supports compatible S Pen",
        source:
          "https://www.samsung.com/uk/support/mobile-devices/what-is-the-difference-between-the-galaxy-z-fold-models/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        chipset: {
          value: "Snapdragon 8 Gen 3 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-z-fold6-flip6-buds3-series-elevate-galaxy-ai-new-heights-unpacked-2024/?r=true",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        chipset: {
          value: "Snapdragon 8 Gen 3 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-z-fold6-and-z-flip6-elevate-galaxy-ai-to-new-heights",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        chipset: {
          value: "Snapdragon 8 Gen 3 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/de/samsung-galaxy-z-fold6-und-z-flip6-schlagen-das-nachste-kapitel-von-galaxy-ai-auf",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFOLDSPECIALEDITION",
    id: "galaxy-z-fold-special-edition",
    slug: "galaxy-z-fold-special-edition",
    name: "Galaxy Z Fold Special Edition",
    year: 2024,
    tier: "Z Fold Special Edition",
    role: "Specialty / regional reference",
    identitySource:
      "https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90-%EA%B0%A4%EB%9F%AD%EC%8B%9C-z-%ED%8F%B4%EB%93%9C-%EC%8A%A4%ED%8E%98%EC%85%9C-%EC%97%90%EB%94%94%EC%85%98-%EA%B5%AD%EB%82%B4-%EC%B6%9C%EC%8B%9C-2",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFOLDSPECIALEDITION",
      "galaxy-z-fold-special-edition",
      "samsung-galaxy-z-fold-special-edition",
    ],
    common: {
      chipset: {
        value: "Snapdragon 8 Gen 3 for Galaxy",
        source:
          "https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90-%EA%B0%A4%EB%9F%AD%EC%8B%9C-z-%ED%8F%B4%EB%93%9C-%EC%8A%A4%ED%8E%98%EC%85%9C-%EC%97%90%EB%94%94%EC%85%98-%EA%B5%AD%EB%82%B4-%EC%B6%9C%EC%8B%9C-2",
        scope: "Korea launch",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "16 GB",
        source:
          "https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90-%EA%B0%A4%EB%9F%AD%EC%8B%9C-z-%ED%8F%B4%EB%93%9C-%EC%8A%A4%ED%8E%98%EC%85%9C-%EC%97%90%EB%94%94%EC%85%98-%EA%B5%AD%EB%82%B4-%EC%B6%9C%EC%8B%9C-2",
        scope: "Korea launch",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "8.0-inch main (20:18); 6.5-inch cover (21:9)",
        source:
          "https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90-%EA%B0%A4%EB%9F%AD%EC%8B%9C-z-%ED%8F%B4%EB%93%9C-%EC%8A%A4%ED%8E%98%EC%85%9C-%EC%97%90%EB%94%94%EC%85%98-%EA%B5%AD%EB%82%B4-%EC%B6%9C%EC%8B%9C-2",
        scope: "Korea launch",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "236 g; folded thickness 10.6 mm",
        source:
          "https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90-%EA%B0%A4%EB%9F%AD%EC%8B%9C-z-%ED%8F%B4%EB%93%9C-%EC%8A%A4%ED%8E%98%EC%85%9C-%EC%97%90%EB%94%94%EC%85%98-%EA%B5%AD%EB%82%B4-%EC%B6%9C%EC%8B%9C-2",
        scope: "Korea launch",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "200 MP main camera",
        source:
          "https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90-%EA%B0%A4%EB%9F%AD%EC%8B%9C-z-%ED%8F%B4%EB%93%9C-%EC%8A%A4%ED%8E%98%EC%85%9C-%EC%97%90%EB%94%94%EC%85%98-%EA%B5%AD%EB%82%B4-%EC%B6%9C%EC%8B%9C-2",
        scope: "Korea launch",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA065G",
    id: "galaxy-a06-5g",
    slug: "galaxy-a06-5g",
    name: "Galaxy A06 5G",
    year: 2025,
    tier: "A0x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA065G", "galaxy-a06-5g", "samsung-galaxy-a06-5g"],
    common: {
      chipset: {
        value: "MediaTek Dimensity 6300",
        source:
          "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "4 / 6 GB",
        source:
          "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "64 / 128 GB",
        source:
          "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch HD+",
        source:
          "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main + 2 MP depth; 8 MP front",
        source:
          "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "4 OS generations; 4 years security",
        source:
          "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP54",
        source:
          "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 15 / One UI 7",
        source:
          "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/in/samsung-india-launches-galaxy-a06-5g-kaam-ka-5g-with-superfast-connectivity-powerful-performance-at-an-affordable-price",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA07",
    id: "galaxy-a07-lte",
    slug: "galaxy-a07-lte",
    name: "Galaxy A07",
    year: 2025,
    tier: "A0x LTE",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA07", "galaxy-a07-lte", "samsung-galaxy-a07-lte"],
    common: {
      ram: {
        value: "4 GB",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP54",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "7.6 mm thick; 184 g",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA175G",
    id: "galaxy-a17-5g",
    slug: "galaxy-a17-5g",
    name: "Galaxy A17 5G",
    year: 2025,
    tier: "A1x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA175G", "galaxy-a17-5g", "samsung-galaxy-a17-5g"],
    common: {
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP54",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "7.5 mm thick; 192 g",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/us/samsung-welcomes-galaxy-a17-5g-galaxy-tab-a11-galaxy-ecosystem/",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/us/samsung-welcomes-galaxy-a17-5g-galaxy-tab-a11-galaxy-ecosystem/",
        scope: "Source-specific; local variants separate",
        note: "US release specification, local other markets not confirmed.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 5 MP ultrawide + 2 MP sensor",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA17LTE",
    id: "galaxy-a17-lte",
    slug: "galaxy-a17-lte",
    name: "Galaxy A17 LTE",
    year: 2025,
    tier: "A1x LTE",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYA17LTE",
      "galaxy-a17-lte",
      "samsung-galaxy-a17-lte",
    ],
    common: {
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP54",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "7.5 mm thick; 190 g",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch Super AMOLED",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 5 MP ultrawide + 2 MP sensor",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/sg/enjoy-essential-and-secure-ai-powered-features-with-samsung-galaxy-a17-and-galaxy-a07",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYS25EDGE",
    id: "galaxy-s25-edge",
    slug: "galaxy-s25-edge",
    name: "Galaxy S25 Edge",
    year: 2025,
    tier: "S Edge",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYS25EDGE",
      "galaxy-s25-edge",
      "samsung-galaxy-s25-edge",
    ],
    common: {
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 / 512 GB",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch QHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "1–120 Hz",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "158.2 × 75.6 × 5.8 mm; 163 g; titanium frame",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "200MP main OIS + 12MP ultrawide; 12MP front",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "2x sensor crop; 10x AI zoom; no separate telephoto",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "3900 mAh typical",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value:
          "25W wired; up to 55% in 30 min (vendor); wireless and PowerShare",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 15 / One UI 7",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Knox Vault / Personal Data Engine",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7 / Bluetooth 5.4",
        source:
          "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 8 Elite for Galaxy",
        source:
          "https://news.samsung.com/global/meet-the-samsung-galaxy-s25-edge-an-engineering-marvel-of-new-slim-hardware-innovation",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "2600 nits peak",
        source:
          "https://www.samsung.com/us/smartphones/galaxy-s25-edge/compare/",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/global/meet-the-samsung-galaxy-s25-edge-an-engineering-marvel-of-new-slim-hardware-innovation",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/us/meet-samsung-galaxy-s25-edge-engineering-marvel-of-new-slim-hardware-innovation/",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S937BZKDEUB — 256 GB",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-s/galaxy-s25-edge-titanium-jetblack-256gb-sm-s937bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/global/meet-the-samsung-galaxy-s25-edge-an-engineering-marvel-of-new-slim-hardware-innovation",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-s/galaxy-s25-edge-titanium-jetblack-256gb-sm-s937bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        sim: {
          value: "Dual nano / nano+eSIM / dual eSIM",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-s/galaxy-s25-edge-titanium-jetblack-256gb-sm-s937bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        network: {
          value: "2G / 3G / LTE / 5G Sub-6; bands in local SKU page",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-s/galaxy-s25-edge-titanium-jetblack-256gb-sm-s937bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S937BLBDEUB — 256 GB",
          source:
            "https://images.samsung.com/is/content/samsung/assets/de/pdf/promotions/disclaimer_NewYear_26.pdf#page=10",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://images.samsung.com/is/content/samsung/assets/de/pdf/promotions/disclaimer_NewYear_26.pdf#page=10",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS25FE",
    id: "galaxy-s25-fe",
    slug: "galaxy-s25-fe",
    name: "Galaxy S25 FE",
    year: 2025,
    tier: "S FE",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/us/meet-samsung-galaxy-s25-fe-gateway-galaxy-ai-flagship-essentials/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYS25FE", "galaxy-s25-fe", "samsung-galaxy-s25-fe"],
    common: {
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Exynos 2400 (4 nm)",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 / 512 GB (global)",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "60 / 120 Hz",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "161.3 × 76.6 × 7.4 mm; 190 g",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50MP main OIS + 12MP ultrawide + 8MP 3x telephoto; 12MP front, 80° FOV",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4900 mAh typical",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value:
          "45W wired; up to 65% in 30 min (vendor); wireless and PowerShare",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 16 / One UI 8",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Seven OS generations; seven years security",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E / Bluetooth 5.4",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "1900 nits peak",
        source:
          "https://images.samsung.com/is/content/samsung/assets/us/business/mobile/phones/galaxy-s25/10102025/S25_Series_B2B_spec_sheet_update_c.pdf#page=2",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Knox Vault / KEEP / Personal Data Engine",
        source:
          "https://news.samsung.com/de/das-samsung-galaxy-s25-fe-ist-da-mit-one-ui-8-an-bord",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S731ULBAXAA — 128 GB",
          source:
            "https://image-us.samsung.com/SamsungUS/business/solutions/industries/government/msrp-price-sheets/10092025/Samsung-HHP-MSRP-Price-File-%28September-2025%29.pdf#page=2",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2400",
          source:
            "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/us/meet-samsung-galaxy-s25-fe-gateway-galaxy-ai-flagship-essentials/",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S731BZKDEUB — 128 GB",
          source:
            "https://www.samsung.com/uk/smartphones/galaxy-s/galaxy-s25-fe-jetblack-128gb-sm-s731bzkdeub/?modelCode=SM-S731BZKDEUB",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2400 (4 nm)",
          source:
            "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/uk/smartphones/galaxy-s/galaxy-s25-fe-jetblack-128gb-sm-s731bzkdeub/?modelCode=SM-S731BZKDEUB",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        sim: {
          value: "Dual nano / nano+eSIM / dual eSIM",
          source:
            "https://www.samsung.com/uk/smartphones/galaxy-s/galaxy-s25-fe-jetblack-128gb-sm-s731bzkdeub/?modelCode=SM-S731BZKDEUB",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        network: {
          value: "2G / 3G / LTE / 5G Sub-6; bands in local SKU page",
          source:
            "https://www.samsung.com/uk/smartphones/galaxy-s/galaxy-s25-fe-jetblack-128gb-sm-s731bzkdeub/?modelCode=SM-S731BZKDEUB",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S731BZKGEUB — 256 GB",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s25-fe-jetblack-256gb-sm-s731bzkgeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2400 (4 nm)",
          source:
            "https://news.samsung.com/global/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s25-fe-jetblack-256gb-sm-s731bzkgeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        sim: {
          value: "Dual nano / nano+eSIM / dual eSIM",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s25-fe-jetblack-256gb-sm-s731bzkgeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        network: {
          value: "2G / 3G / LTE / 5G Sub-6; bands in local SKU page",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s25-fe-jetblack-256gb-sm-s731bzkgeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYXCOVER7PRO",
    id: "galaxy-xcover7-pro",
    slug: "galaxy-xcover7-pro",
    name: "Galaxy XCover7 Pro",
    year: 2025,
    tier: "XCover Pro",
    role: "Specialty / enterprise reference",
    identitySource:
      "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYXCOVER7PRO",
      "galaxy-xcover7-pro",
      "samsung-galaxy-xcover7-pro",
    ],
    common: {
      chipset: {
        value: "Snapdragon 7s Gen 3 (4 nm)",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "6 GB",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB launch; microSD up to 2 TB",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.6-inch FHD+ TFT LCD; Vision Booster",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Up to 120 Hz",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main + 8 MP ultrawide; 13 MP front",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4350 mAh typical; user replaceable",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "15 W wired; POGO charging",
        source:
          "https://www.samsung.com/uk/business/smartphones/xcover/galaxy-xcover7-pro-black-128gb-sm-g766bzkdeeb/",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "7 OS generations; 7 years security",
        source:
          "https://news.samsung.com/de/robust-sicher-und-smart-samsung-galaxy-xcover7-pro-und-galaxy-tab-active5-pro",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "168.6 × 79.9 × 10.2 mm; 240 g",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 15 / One UI 7",
        source:
          "https://images.samsung.com/is/content/samsung/assets/global/ir/docs/2025_3Q_Interim_Report.pdf#page=179",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E; Bluetooth 5.4; NFC",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox with Knox Vault, eSE",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      sim: {
        value: "Dual SIM (physical + eSIM), market dependent",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; exact regional bands vary",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ruggedTesting: {
        value:
          "MIL-STD-810H tested; sanitizers tested under manufacturer conditions",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      glass: {
        value: "Corning Gorilla Glass Victus+",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      batteryReplaceability: {
        value: "User-replaceable battery; spare sold separately",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      pogoDock: {
        value: "POGO charging only; compatible dock separately sold",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      programmableKeys: {
        value: "XCover Key + Top Key",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dex: {
        value: "Samsung DeX supported",
        source:
          "https://www.samsung.com/uk/business/smartphones/xcover/galaxy-xcover7-pro-black-128gb-sm-g766bzkdeeb/",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      interface: {
        value: "USB-C 3.2",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      touch: {
        value:
          "Touch sensitivity for wet conditions/gloves, vendor limitations",
        source:
          "https://news.samsung.com/global/samsung-introduces-galaxy-xcover7-pro-and-galaxy-tab-active5-pro-ruggedized-devices-for-frontline-excellence",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; source configuration only. Not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storageVariant: {
        value: "256 GB UK Enterprise Edition SKU SM-G766BZKFEEB; 6 GB RAM",
        source:
          "https://www.samsung.com/uk/business/smartphones/xcover/galaxy-xcover7-pro-black-256gb-sm-g766bzkfeeb/",
        scope: "Source-specific; local variants separate",
        note: "Separate local configuration; do not use 256 GB quote against 128 GB predecessor.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-G766UZKFN14 — unlocked 128 GB",
          source:
            "https://www.samsung.com/us/business/smartphones/galaxy-xcover7-pro/buy/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 7s Gen 3",
          source:
            "https://news.samsung.com/us/samsung-introduces-galaxy-xcover7-pro-galaxy-tab-active5-pro-ruggedized-devices-frontline-excellence/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/us/business/smartphones/galaxy-xcover7-pro/buy/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-G766BZKDEEB — 128 GB; separate SM-G766BZKFEEB — 256 GB",
          source:
            "https://www.samsung.com/uk/business/smartphones/xcover/galaxy-xcover7-pro-black-128gb-sm-g766bzkdeeb/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 7s Gen 3",
          source:
            "https://www.samsung.com/uk/business/smartphones/xcover/galaxy-xcover7-pro-black-128gb-sm-g766bzkdeeb/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB launch; separate 256 GB UK SKU",
          source:
            "https://www.samsung.com/uk/business/smartphones/xcover/galaxy-xcover7-pro-black-256gb-sm-g766bzkfeeb/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-G766BZKDEEB — Enterprise Edition 128 GB",
          source:
            "https://www.samsung.com/de/business/smartphones/xcover/galaxy-xcover7-pro-sm-g766bzkdeeb/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/de/business/smartphones/xcover/galaxy-xcover7-pro-sm-g766bzkdeeb/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      FR: {
        modelNumber: {
          value: "SM-G766BZKDEEB — Enterprise Edition 128 GB",
          source:
            "https://www.samsung.com/fr/business/smartphones/xcover/galaxy-xcover7-pro-sm-g766bzkdeeb/buy/",
          scope: "FR — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/fr/business/smartphones/xcover/galaxy-xcover7-pro-sm-g766bzkdeeb/buy/",
          scope: "FR — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      IT: {
        modelNumber: {
          value: "SM-G766BZKDEUE — 128 GB; alternate EE SM-G766BZKDEEE",
          source:
            "https://www.samsung.com/it/business/smartphones/xcover/galaxy-xcover7-pro-black-128gb-5g-sm-g766bzkdeue/buy/",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/it/business/smartphones/xcover/galaxy-xcover7-pro-black-128gb-5g-sm-g766bzkdeue/buy/",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      ES: {
        modelNumber: {
          value: "SM-G766BZKDEEB — 128 GB",
          source:
            "https://www.samsung.com/es/business/smartphones/xcover/galaxy-xcover7-pro-sm-g766bzkdeeb/buy/",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/es/business/smartphones/xcover/galaxy-xcover7-pro-sm-g766bzkdeeb/buy/",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local named SKU evidence; business/enterprise and consumer channels not interchangeable; stock/cash price pending",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFLIP7",
    id: "galaxy-z-flip7",
    slug: "galaxy-z-flip7",
    name: "Galaxy Z Flip7",
    year: 2025,
    tier: "Z Flip",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/us/samsung-elevates-foldable-era-everyday-well-being-global-launch-galaxy-z-fold7-galaxy-z-flip7-galaxy-watch8-series/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFLIP7",
      "galaxy-z-flip7",
      "samsung-galaxy-z-flip7",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Exynos 2500",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 / 512 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.9-inch 2520 × 1080 main; 4.1-inch 1048 × 948 cover",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main 1–120 Hz; cover 60/120 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 85.5 × 75.2 × 13.7 mm; unfolded 166.7 × 75.2 × 6.5 mm; 188 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50 MP main OIS + 12 MP ultrawide; 10 MP front; no dedicated telephoto",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4300 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired; vendor up to 50% / 30 min; wireless and PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 16 / One UI 8",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7 / Bluetooth 5.4",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP48; not dustproof",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "2x optical-quality sensor crop; no dedicated tele",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Seven OS generations; seven years security",
        source:
          "https://www.samsung.com/global/sustainability/landing_hub-file/AZfy7rlKMwIALYMa/Galaxy_Z_Flip7_Environmental_Report_EN.pdf#page=6",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "2600 nits peak, main and cover",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      sim: {
        value: "One nano SIM + multi eSIM",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Global configuration only; carrier and local model support may vary.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      formFactor: {
        value: "4.1-inch edge-to-edge FlexWindow; Samsung DeX available",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-F766UDBAXAA — 256 GB",
          source:
            "https://image-us.samsung.com/SamsungUS/business/solutions/industries/government/msrp-price-sheets/04072026/Samsung_HHP_MSRP_Price_File_%28March_2026%29.pdf#page=1",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2500",
          source:
            "https://news.samsung.com/us/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://image-us.samsung.com/SamsungUS/business/solutions/industries/government/msrp-price-sheets/04072026/Samsung_HHP_MSRP_Price_File_%28March_2026%29.pdf#page=1",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-F766BZKGEUB — 256 GB",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-flip7-jetblack-256gb-sm-f766bzkgeub/buy/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2500",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-flip7-jetblack-256gb-sm-f766bzkgeub/buy/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        chipset: {
          value: "Exynos 2500",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://news.samsung.com/de/verkaufsstart-von-galaxy-z-fold7-galaxy-z-flip7-und-galaxy-watch8",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      IT: {
        chipset: {
          value: "Exynos 2500",
          source:
            "https://www.samsung.com/it/mobile-phone-buying-guide/galaxy-z-8-series-vs-galaxy-z-7-series/",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://www.samsung.com/it/mobile-phone-buying-guide/galaxy-z-8-series-vs-galaxy-z-7-series/",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      ES: {
        chipset: {
          value: "Exynos 2500",
          source:
            "https://www.samsung.com/es/mobile-phone-buying-guide/galaxy-z-8-series-vs-galaxy-z-7-series/",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://www.samsung.com/es/mobile-phone-buying-guide/galaxy-z-8-series-vs-galaxy-z-7-series/",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFLIP7FE",
    id: "galaxy-z-flip7-fe",
    slug: "galaxy-z-flip7-fe",
    name: "Galaxy Z Flip7 FE",
    year: 2025,
    tier: "Z Flip FE",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/us/samsung-elevates-foldable-era-everyday-well-being-global-launch-galaxy-z-fold7-galaxy-z-flip7-galaxy-watch8-series/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFLIP7FE",
      "galaxy-z-flip7-fe",
      "samsung-galaxy-z-flip7-fe",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Exynos 2400",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch 2640 × 1080 main; 3.4-inch 720 × 748 cover",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main 1–120 Hz; cover 60 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 85.1 × 71.9 × 14.9 mm; unfolded 165.1 × 71.9 × 6.9 mm; 187 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50 MP main OIS + 12 MP ultrawide; 10 MP front; no dedicated telephoto",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired; vendor up to 50% / 30 min; wireless and PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 16 / One UI 8",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E / Bluetooth 5.4",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP48; not dustproof",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "2x optical-quality sensor crop; no dedicated tele",
        source:
          "https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-flip7-fe-white-128gb-sm-f761bzwgeub/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Seven OS generations; seven years security",
        source:
          "https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-flip7-fe-white-128gb-sm-f761bzwgeub/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "2600 nits main peak",
        source:
          "https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-flip7-fe-white-128gb-sm-f761bzwgeub/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      sim: {
        value: "One nano SIM + multi eSIM",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Global configuration only; carrier and local model support may vary.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      formFactor: {
        value: "3.4-inch cover with value-tier hardware",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        chipset: {
          value: "Exynos 2400",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-F761BZWGEUB — 128 GB",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-flip7-fe-white-128gb-sm-f761bzwgeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2400",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-flip7-fe-white-128gb-sm-f761bzwgeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        chipset: {
          value: "Exynos 2400",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/de/verkaufsstart-von-galaxy-z-fold7-galaxy-z-flip7-und-galaxy-watch8",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFOLD7",
    id: "galaxy-z-fold7",
    slug: "galaxy-z-fold7",
    name: "Galaxy Z Fold7",
    year: 2025,
    tier: "Z Fold",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/us/samsung-elevates-foldable-era-everyday-well-being-global-launch-galaxy-z-fold7-galaxy-z-flip7-galaxy-watch8-series/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFOLD7",
      "galaxy-z-fold7",
      "samsung-galaxy-z-fold7",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 8 Elite for Galaxy",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "12 / 16 GB (storage-dependent)",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 / 512 GB / 1 TB",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "8.0-inch 2184 × 1968 main; 6.5-inch 2520 × 1080 cover",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main and cover 1–120 Hz",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 158.4 × 72.8 × 8.9 mm; unfolded 158.4 × 143.2 × 4.2 mm; 215 g",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "200 MP main OIS + 12 MP UW + 10 MP 3x tele OIS; 10 MP cover; 10 MP main",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4400 mAh typical",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired; wireless and PowerShare",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 16 / One UI 8",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7 / Bluetooth 5.4",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP48; not dustproof",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Seven OS generations; seven years security",
        source:
          "https://www.samsung.com/global/sustainability/landing_hub-file/AZfy7mI6Mu0ALYMa/Galaxy_Z_Fold7_Environmental_Report_EN.pdf#page=6",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      stylus: {
        value: "S Pen not supported",
        source:
          "https://www.samsung.com/uk/support/mobile-devices/what-is-the-difference-between-the-galaxy-z-fold-models/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-F966UDBAXAA — 256 GB",
          source:
            "https://www.samsung.com/us/smartphones/galaxy-z-fold7/buy/galaxy-z-fold7-256gb-unlocked-sku-sm-f966udbaxaa/?msockid=1bedc8f4369c607f0d14dff1378761c2",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/us/smartphones/galaxy-z-fold7/buy/galaxy-z-fold7-256gb-unlocked-sku-sm-f966udbaxaa/?msockid=1bedc8f4369c607f0d14dff1378761c2",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-F966BZKBEUB — 256 GB",
          source:
            "https://www.samsung.com/uk/smartphones/galaxy-z-fold7/buy/?ad=80333279329660",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/uk/smartphones/galaxy-z-fold7/buy/?ad=80333279329660",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/us/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones/?r=true",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB / 1 TB",
          source:
            "https://news.samsung.com/de/verkaufsstart-von-galaxy-z-fold7-galaxy-z-flip7-und-galaxy-watch8",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZTRIFOLD",
    id: "galaxy-z-trifold",
    slug: "galaxy-z-trifold",
    name: "Galaxy Z TriFold",
    year: 2025,
    tier: "Z TriFold",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/us/highly-anticipated-samsung-galaxy-z-trifold-available-u-s-jan-30/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZTRIFOLD",
      "galaxy-z-trifold",
      "samsung-galaxy-z-trifold",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 8 Elite for Galaxy",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "16 GB",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "512 GB / 1 TB (global)",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "10.0-inch 2160 × 1584 main; 6.5-inch 2520 × 1080 cover",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main and cover 1–120 Hz",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 159.2 × 75.0 × 12.9 mm; unfolded 159.2 × 214.1 × 3.9/4.2/4.0 mm; 309 g",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "200 MP main OIS + 12 MP UW + 10 MP 3x tele OIS; 10 MP cover and main",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5600 mAh typical; three cells",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value:
          "45 W wired; up to 50% / 30 min (vendor); 15 W wireless and PowerShare",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 16 / One UI 8",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7 / Bluetooth 5.4",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP48; not dustproof",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "1600 nits main; 2600 nits cover peak",
        source:
          "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        chipset: {
          value: "Snapdragon 8 Elite for Galaxy",
          source:
            "https://news.samsung.com/global/introducing-galaxy-z-trifold-the-shape-of-whats-next-in-mobile-innovation",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "512 GB",
          source:
            "https://news.samsung.com/us/highly-anticipated-samsung-galaxy-z-trifold-available-u-s-jan-30/",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYA075G",
    id: "galaxy-a07-5g",
    slug: "galaxy-a07-5g",
    name: "Galaxy A07 5G",
    year: 2026,
    tier: "A0x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-launches-galaxy-a07-5g-bringing-intelligence-and-reliable-performance-to-more-galaxy-a-series-devices",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA075G", "galaxy-a07-5g", "samsung-galaxy-a07-5g"],
    common: {
      display: {
        value: "6.7-inch",
        source:
          "https://news.samsung.com/global/samsung-launches-galaxy-a07-5g-bringing-intelligence-and-reliable-performance-to-more-galaxy-a-series-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/samsung-launches-galaxy-a07-5g-bringing-intelligence-and-reliable-performance-to-more-galaxy-a-series-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main + 2 MP depth; 8 MP front",
        source:
          "https://news.samsung.com/global/samsung-launches-galaxy-a07-5g-bringing-intelligence-and-reliable-performance-to-more-galaxy-a-series-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "6000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-launches-galaxy-a07-5g-bringing-intelligence-and-reliable-performance-to-more-galaxy-a-series-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/global/samsung-launches-galaxy-a07-5g-bringing-intelligence-and-reliable-performance-to-more-galaxy-a-series-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP54",
        source:
          "https://news.samsung.com/global/samsung-launches-galaxy-a07-5g-bringing-intelligence-and-reliable-performance-to-more-galaxy-a-series-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "800 nits high brightness mode",
        source:
          "https://news.samsung.com/global/samsung-launches-galaxy-a07-5g-bringing-intelligence-and-reliable-performance-to-more-galaxy-a-series-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-launches-galaxy-a07-5g-bringing-intelligence-and-reliable-performance-to-more-galaxy-a-series-devices",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/samsung-launches-galaxy-a07-5g-bringing-intelligence-and-reliable-performance-to-more-galaxy-a-series-devices",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA08",
    id: "galaxy-a08-lte",
    slug: "galaxy-a08-lte",
    name: "Galaxy A08",
    year: 2026,
    tier: "A0x LTE",
    role: "Active research candidate",
    identitySource:
      "https://www.samsung.com/nz/news/local/samsung-elevates-the-everyday-smartphone-experience-with-the-new-galaxy-a18-and-galaxy-a08/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA08", "galaxy-a08-lte", "samsung-galaxy-a08-lte"],
    common: {
      chipset: {
        value: "MediaTek Helio G99+",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "4 GB",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "64 GB; microSD up to 2 TB",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch HD+ PLS LCD",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main + 2 MP depth; 8 MP front",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "6000 mAh",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP64",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "167.4 × 77.4 × 8.0 mm; 197 g",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "One UI 9",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Bluetooth 5.3",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox",
        source:
          "https://news.samsung.com/in/the-samsung-galaxy-a08-a-budget-friendly-performer-for-everyday-productivity-and-photography",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://www.samsung.com/nz/news/local/samsung-elevates-the-everyday-smartphone-experience-with-the-new-galaxy-a18-and-galaxy-a08/",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA18",
    id: "galaxy-a18",
    slug: "galaxy-a18",
    name: "Galaxy A18",
    year: 2026,
    tier: "A1x LTE",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA18", "galaxy-a18", "samsung-galaxy-a18"],
    common: {
      chipset: {
        value: "MediaTek Helio G99+",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "4 GB",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 GB",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "90 Hz",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main + 5 MP ultrawide + 2 MP macro; 13 MP front",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP64",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "LTE; country bands unverified",
        source:
          "https://news.samsung.com/sg/everyday-experiences-elevated-samsung-announces-the-new-galaxy-a18",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA275G",
    id: "galaxy-a27-5g",
    slug: "galaxy-a27-5g",
    name: "Galaxy A27 5G",
    year: 2026,
    tier: "A2x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA275G", "galaxy-a27-5g", "samsung-galaxy-a27-5g"],
    common: {
      chipset: {
        value: "Snapdragon 6 Gen 3",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "6 / 8 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB; microSD up to 2 TB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 5 MP ultrawide + 2 MP macro; 12 MP front",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "25 W wired",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP64",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "162.4 × 78.2 × 7.8 mm; 200 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 16 / One UI 8.5",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/samsung-galaxy-a27-5g-brings-an-immersive-display-and-awesome-intelligence-to-more-users",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {},
  },
  {
    canonicalId: "SAMSUNG-GALAXYA375G",
    id: "galaxy-a37-5g",
    slug: "galaxy-a37-5g",
    name: "Galaxy A37 5G",
    year: 2026,
    tier: "A3x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA375G", "galaxy-a37-5g", "samsung-galaxy-a37-5g"],
    common: {
      ram: {
        value: "6 / 8 / 12 GB",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 GB",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Super AMOLED",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 8 MP UW + 5 MP macro; 12 MP front",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "162.9 × 78.2 × 7.4 mm; 196 g",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 16 / One UI 8.5",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "45 W wired",
        source:
          "https://www.samsung.com/hk_en/news/product/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price/",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Exynos 1480",
        source:
          "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-a57-5g-vs-galaxy-a37-5g/",
        scope: "Source-specific; local variants separate",
        note: "German manufacturer comparison; local SKU remains to be confirmed.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      UK: {
        storage: {
          value: "128 GB consumer launch",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-a57-5g-and-galaxy-a37-5g-now-available",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local source-specific facts; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        chipset: {
          value: "Exynos 1480",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-a57-5g-vs-galaxy-a37-5g/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local source-specific facts; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYA575G",
    id: "galaxy-a57-5g",
    slug: "galaxy-a57-5g",
    name: "Galaxy A57 5G",
    year: 2026,
    tier: "A5x 5G",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYA575G", "galaxy-a57-5g", "samsung-galaxy-a57-5g"],
    common: {
      ram: {
        value: "8 / 12 GB",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 / 512 GB",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Super AMOLED+",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "120 Hz",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value: "50 MP main OIS + 12 MP UW + 5 MP macro; 12 MP front",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "161.5 × 76.8 × 6.9 mm; 179 g",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 16 / One UI 8.5",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "6 OS generations; 6 years security",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value: "45 W wired",
        source:
          "https://www.samsung.com/hk_en/news/product/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price/",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Manufacturer specification; does not establish real-world benefit. Published source market/configuration only.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Exynos 1680",
        source:
          "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-a57-5g-vs-galaxy-a37-5g/",
        scope: "Source-specific; local variants separate",
        note: "German manufacturer comparison; local SKU remains to be confirmed.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; country bands unverified",
        source:
          "https://news.samsung.com/global/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price",
        scope: "Source-specific; local variants separate",
        note: "Catalogue marketed generation, not country-specific band verification.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      UK: {
        storage: {
          value: "256 GB consumer launch",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-a57-5g-and-galaxy-a37-5g-now-available",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local source-specific facts; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        chipset: {
          value: "Exynos 1680",
          source:
            "https://www.samsung.com/de/support/mobile-devices/vergleich-galaxy-a57-5g-vs-galaxy-a37-5g/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local source-specific facts; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYS26FE",
    id: "galaxy-s26-fe",
    slug: "galaxy-s26-fe",
    name: "Galaxy S26 FE",
    year: 2026,
    tier: "S FE",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/us/samsung-galaxy-s26-fe-delivering-latest-flagship-features-what-matters-most/",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: ["SAMSUNG-GALAXYS26FE", "galaxy-s26-fe", "samsung-galaxy-s26-fe"],
    common: {
      ipRating: {
        value: "IP68",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Exynos 2500 (3 nm)",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "8 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "128 / 256 / 512 GB (global)",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.7-inch FHD+ Dynamic AMOLED 2X",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "60 / 120 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value: "161.6 × 76.9 × 7.4 mm; 193 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50MP main OIS + 12MP ultrawide + 8MP 3x telephoto; 12MP front, 85° FOV",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4900 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value:
          "45W wired; up to 69% in 30 min (vendor); 15W wireless and PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 17 / One UI 9",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Seven OS generations; seven years security",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 6E / Bluetooth 5.4",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "1900 nits peak",
        source:
          "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
        scope: "Global; local variants separate",
        note: "Published specification; does not establish experienced improvement.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-S741UZKAXAA — 128 GB",
          source:
            "https://www.samsung.com/us/smartphones/galaxy-s26-fe/buy/galaxy-s26-fe-128gb-unlocked-sku-sm-s741uzkaxaa/",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2500",
          source:
            "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 / 256 GB",
          source:
            "https://news.samsung.com/us/samsung-galaxy-s26-fe-delivering-latest-flagship-features-what-matters-most/",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-S741BZKDEUB — 128 GB",
          source:
            "https://www.samsung.com/uk/smartphones/galaxy-s/galaxy-s26-fe-graphite-128gb-sm-s741bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2500 (3 nm)",
          source:
            "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/uk/smartphones/galaxy-s/galaxy-s26-fe-graphite-128gb-sm-s741bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        sim: {
          value: "Dual nano / nano+eSIM / dual eSIM",
          source:
            "https://www.samsung.com/uk/smartphones/galaxy-s/galaxy-s26-fe-graphite-128gb-sm-s741bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        network: {
          value: "2G / 3G / LTE / 5G Sub-6; bands in local SKU page",
          source:
            "https://www.samsung.com/uk/smartphones/galaxy-s/galaxy-s26-fe-graphite-128gb-sm-s741bzkdeub/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-S741BLGDEUB — 128 GB",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s26-fe-pistachio-128gb-sm-s741blgdeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2500 (3 nm)",
          source:
            "https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "128 GB",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s26-fe-pistachio-128gb-sm-s741blgdeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        sim: {
          value: "Dual nano / nano+eSIM / dual eSIM",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s26-fe-pistachio-128gb-sm-s741blgdeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        network: {
          value: "2G / 3G / LTE / 5G Sub-6; bands in local SKU page",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-s/galaxy-s26-fe-pistachio-128gb-sm-s741blgdeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFLIP8",
    id: "galaxy-z-flip8",
    slug: "galaxy-z-flip8",
    name: "Galaxy Z Flip8",
    year: 2026,
    tier: "Z Flip",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-officially-launches-galaxy-z-fold8-ultra-fold8-flip8-watch-ultra2-and-watch9",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFLIP8",
      "galaxy-z-flip8",
      "samsung-galaxy-z-flip8",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Exynos 2600 (global newsroom, UK/EU)",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "US Snapdragon variant documented separately in regional records; never generalize.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "12 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 / 512 GB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "6.9-inch 2520 × 1080 main; 4.1-inch 1048 × 948 cover",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main 1–120 Hz; cover 60/120 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 85.7 × 75.4 × 13.1 mm; unfolded 166.9 × 75.4 × 6.1 mm; 180 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50 MP main OIS + 12 MP ultrawide; 10 MP front; no dedicated telephoto",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4300 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value:
          "25 W wired; vendor up to 55% / 30 min; 15 W wireless and PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 17 / One UI 9",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7 / Bluetooth 5.4",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP48; not dustproof",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "2x optical-quality sensor crop; no dedicated tele",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Seven OS generations; seven years security",
        source:
          "https://www.samsung.com/global/sustainability/popup/popup_doc/AYUr5BbKFUkAIx_C/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "2600 nits peak (manufacturer)",
        source:
          "https://images.samsung.com/is/content/samsung/assets/global/ir/docs/2026_3Q_Interim_Report.pdf#page=168",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      formFactor: {
        value: "4.1-inch FlexWindow; slimmer body; Horizon Lock vendor feature",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-F776ULGAXAA — 256 GB",
          source: "https://www.samsung.com/us/smartphones/galaxy-z-flip8/buy/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Elite Gen 5 for Galaxy",
          source: "https://www.samsung.com/us/smartphones/galaxy-z-flip8/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source: "https://www.samsung.com/us/smartphones/galaxy-z-flip8/buy/",
          scope: "US — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-F776BLIGEUB — 256 GB",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-flip8-pink-256gb-sm-f776bligeub/buy/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2600",
          source:
            "https://news.samsung.com/uk/samsung-galaxy-z-fold8-ultra-fold8-and-flip8-foldables-perfected-for-every-way-of-living",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-flip8-pink-256gb-sm-f776bligeub/buy/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-F776BLGGEUB — 256 GB",
          source:
            "https://www.samsung.com/de/business/smartphones/galaxy-z/galaxy-z-flip8-mint-256gb-sm-f776blggeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2600",
          source:
            "https://www.samsung.com/de/business/smartphones/galaxy-z/galaxy-z-flip8-mint-256gb-sm-f776blggeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/de/business/smartphones/galaxy-z/galaxy-z-flip8-mint-256gb-sm-f776blggeub/",
          scope: "DE — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      FR: {
        chipset: {
          value: "Exynos 2600",
          source:
            "https://www.samsung.com/fr/support/mobile-devices/what-is-the-difference-between-the-galaxy-z-flip-models/",
          scope: "FR — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 / 512 GB",
          source:
            "https://www.samsung.com/fr/smartphones/galaxy-z-flip8/buy/?modelCode=SM-F776BZKGEUB",
          scope: "FR — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      IT: {
        modelNumber: {
          value: "SM-F776BLIGEUE — 256 GB",
          source:
            "https://www.samsung.com/it/smartphones/galaxy-z-flip8/buy/?cid=it_ow_community_galaxy-z-flip8_launch_f2h26_text_07082026",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2600",
          source:
            "https://www.samsung.com/it/mobile-phone-buying-guide/galaxy-z-8-series-vs-galaxy-z-7-series/",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/it/smartphones/galaxy-z-flip8/buy/?cid=it_ow_community_galaxy-z-flip8_launch_f2h26_text_07082026",
          scope: "IT — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      ES: {
        modelNumber: {
          value: "SM-F776BLIGEUB — 256 GB",
          source:
            "https://www.samsung.com/es/business/smartphones/galaxy-z/galaxy-z-flip8-pink-256gb-sm-f776bligeub/",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Exynos 2600",
          source:
            "https://www.samsung.com/es/mobile-phone-buying-guide/galaxy-z-8-series-vs-galaxy-z-7-series/",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/es/business/smartphones/galaxy-z/galaxy-z-flip8-pink-256gb-sm-f776bligeub/",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        network: {
          value: "5G Sub-6 bands listed in local product specifications",
          source:
            "https://www.samsung.com/es/business/smartphones/galaxy-z/galaxy-z-flip8-pink-256gb-sm-f776bligeub/",
          scope: "ES — recorded source configuration; not live availability",
          note: "Local manufacturer evidence; live stock and cash price not confirmed",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFOLD8",
    id: "galaxy-z-fold8",
    slug: "galaxy-z-fold8",
    name: "Galaxy Z Fold8",
    year: 2026,
    tier: "Z Fold",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-officially-launches-galaxy-z-fold8-ultra-fold8-flip8-watch-ultra2-and-watch9",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFOLD8",
      "galaxy-z-fold8",
      "samsung-galaxy-z-fold8",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 8 Elite Gen 5 for Galaxy",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "12 / 16 GB (storage-dependent)",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 / 512 GB / 1 TB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "7.6-inch 2448 × 1848 main; 5.5-inch 1972 × 1248 cover",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main and cover 1–120 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 123.9 × 81.9 × 9.7 mm; unfolded 123.9 × 161.4 × 4.5 mm; 201 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "50 MP main OIS + 50 MP UW; no separate tele; 10 MP cover and main",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "4800 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value:
          "45 W wired; up to 63% / 30 min (vendor); 20 W wireless and PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 17 / One UI 9",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7 / Bluetooth 6.0",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP48; not dustproof",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "2x sensor crop; no separate tele",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Seven OS generations; seven years security",
        source:
          "https://www.samsung.com/global/sustainability/popup/popup_doc/AYUr46NKFTIAIx_C/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "3000 nits main peak",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      stylus: {
        value: "S Pen not supported",
        source:
          "https://www.samsung.com/de/support/mobile-devices/what-is-the-difference-between-the-galaxy-z-fold8-ultra-and-z-fold8/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-F971UZWAXAA — 256 GB",
          source:
            "https://www.samsung.com/us/smartphones/galaxy-z-fold8/buy/galaxy-z-fold8-256gb-unlocked-sku-sm-f971uzwaxaa/?offerCID=ReserveLSV",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Elite Gen 5 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/us/smartphones/galaxy-z-fold8/buy/galaxy-z-fold8-256gb-unlocked-sku-sm-f971uzwaxaa/?offerCID=ReserveLSV",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      UK: {
        modelNumber: {
          value: "SM-F971BZKBEUB — 256 GB",
          source: "https://www.samsung.com/uk/smartphones/galaxy-z-fold8/buy/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Elite Gen 5 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source: "https://www.samsung.com/uk/smartphones/galaxy-z-fold8/buy/",
          scope: "UK — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-F971BZGBEUB — 256 GB",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-z-fold8/buy/?cid=de_ow_community_galaxy-z-fold8-_pre-order_none_text_blog-copy_30072026",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Elite Gen 5 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/de/smartphones/galaxy-z-fold8/buy/?cid=de_ow_community_galaxy-z-fold8-_pre-order_none_text_blog-copy_30072026",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
  {
    canonicalId: "SAMSUNG-GALAXYZFOLD8ULTRA",
    id: "galaxy-z-fold8-ultra",
    slug: "galaxy-z-fold8-ultra",
    name: "Galaxy Z Fold8 Ultra",
    year: 2026,
    tier: "Z Fold Ultra",
    role: "Active research candidate",
    identitySource:
      "https://news.samsung.com/global/samsung-officially-launches-galaxy-z-fold8-ultra-fold8-flip8-watch-ultra2-and-watch9",
    releaseScope:
      "RELEASED IN SOURCE MARKET; CURRENT LOCAL AVAILABILITY UNVERIFIED",
    aliases: [
      "SAMSUNG-GALAXYZFOLD8ULTRA",
      "galaxy-z-fold8-ultra",
      "samsung-galaxy-z-fold8-ultra",
    ],
    common: {
      network: {
        value: "5G / LTE; local bands vary",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      security: {
        value: "Samsung Knox / Knox Vault",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      chipset: {
        value: "Snapdragon 8 Elite Gen 5 for Galaxy",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ram: {
        value: "12 / 16 GB (storage-dependent)",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      storage: {
        value: "256 / 512 GB / 1 TB",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      display: {
        value: "8.0-inch 2504 × 2256 main; 6.5-inch 2520 × 1080 cover",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      refresh: {
        value: "Main and cover 1–120 Hz",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      dimensions: {
        value:
          "Folded 158.4 × 72.8 × 8.9 mm; unfolded 158.4 × 143.2 × 4.1 mm; 215 g",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      cameras: {
        value:
          "200 MP main OIS + 50 MP UW + 10 MP 3x tele OIS; 10 MP cover and main",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      battery: {
        value: "5000 mAh typical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      charging: {
        value:
          "45 W wired; up to 67% / 30 min (vendor); 20 W wireless and PowerShare",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      software: {
        value: "Android 17 / One UI 9",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      connectivity: {
        value: "Wi-Fi 7 / Bluetooth 6.0",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      ipRating: {
        value: "IP48; not dustproof",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      zoom: {
        value: "3x optical",
        source:
          "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      support: {
        value: "Seven OS generations; seven years security",
        source:
          "https://www.samsung.com/global/sustainability/popup/popup_doc/AYUr46NKFTIAIx_C/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      brightness: {
        value: "3000 nits main peak",
        source:
          "https://www.samsung.com/de/support/mobile-devices/what-is-the-difference-between-the-galaxy-z-fold8-ultra-and-z-fold8/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
      stylus: {
        value: "S Pen not supported",
        source:
          "https://www.samsung.com/de/support/mobile-devices/what-is-the-difference-between-the-galaxy-z-fold8-ultra-and-z-fold8/",
        scope: "Global; local variants separate",
        note: "Manufacturer specification; not a measured experience gain.",
        checkedAt: "2026-12-04",
        publicationApproved: false,
        reviewGate: "RESEARCH ONLY",
      },
    },
    regions: {
      US: {
        modelNumber: {
          value: "SM-F976UDGAXAA — 256 GB",
          source:
            "https://www.samsung.com/us/smartphones/galaxy-z-fold8-ultra/buy/",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Elite Gen 5 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://www.samsung.com/us/smartphones/galaxy-z-fold8-ultra/buy/",
          scope: "US — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
      DE: {
        modelNumber: {
          value: "SM-F976BZKBEUB — 256 GB",
          source:
            "https://images.samsung.com/is/content/samsung/assets/de/pdf/promotions/disclaimer_2026_BlackFriday.pdf#page=23",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        chipset: {
          value: "Snapdragon 8 Elite Gen 5 for Galaxy",
          source:
            "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
        storage: {
          value: "256 GB",
          source:
            "https://images.samsung.com/is/content/samsung/assets/de/pdf/promotions/disclaimer_2026_BlackFriday.pdf#page=23",
          scope: "DE — recorded source configuration; not live availability",
          note: "Source-linked local facts only; no confirmed live offer",
          checkedAt: "2026-12-04",
          publicationApproved: false,
          reviewGate: "RESEARCH ONLY",
        },
      },
    },
  },
];
export const samsungPairs: SamsungPairReference[] = [
  {
    from: "galaxy-a04",
    to: "galaxy-a05",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a04s",
    to: "galaxy-a05s",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a14-5g",
    to: "galaxy-a15-5g",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a13-lte",
    to: "galaxy-a14-lte",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a14-lte",
    to: "galaxy-a15-lte",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a23-lte",
    to: "galaxy-a24-lte",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a33-5g",
    to: "galaxy-a34-5g",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a53-5g",
    to: "galaxy-a54-5g",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-s21-fe-5g",
    to: "galaxy-s23-fe",
    relationship: "MODEL-NUMBER GAP / REVIEW",
    automatic: false,
  },
  {
    from: "galaxy-s22-plus",
    to: "galaxy-s23-plus",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-s22",
    to: "galaxy-s23",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-s22-ultra",
    to: "galaxy-s23-ultra",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-z-flip4",
    to: "galaxy-z-flip5",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-z-fold4",
    to: "galaxy-z-fold5",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a05",
    to: "galaxy-a06-lte",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a15-5g",
    to: "galaxy-a16-5g",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a15-lte",
    to: "galaxy-a16-lte",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a34-5g",
    to: "galaxy-a35-5g",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a54-5g",
    to: "SAMSUNG-GALAXYA555G",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-s23-fe",
    to: "galaxy-s24-fe",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-s23-plus",
    to: "SAMSUNG-GALAXYS24PLUS",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-s23",
    to: "galaxy-s24",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-s23-ultra",
    to: "SAMSUNG-GALAXYS24ULTRA",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-z-flip5",
    to: "galaxy-z-flip6",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-z-fold5",
    to: "galaxy-z-fold6",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a06-lte",
    to: "galaxy-a07-lte",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a16-5g",
    to: "galaxy-a17-5g",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a16-lte",
    to: "galaxy-a17-lte",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a25-5g",
    to: "ONOCRA-SAMSUNG-GALAXY-A26-5G",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a35-5g",
    to: "SAMSUNG-GALAXYA365G",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "SAMSUNG-GALAXYA555G",
    to: "SAMSUNG-GALAXYA565G",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-s24-fe",
    to: "galaxy-s25-fe",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "SAMSUNG-GALAXYS24PLUS",
    to: "SAMSUNG-GALAXYS25PLUS",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-s24",
    to: "galaxy-s25",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "SAMSUNG-GALAXYS24ULTRA",
    to: "SAMSUNG-GALAXYS25ULTRA",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-z-flip6",
    to: "galaxy-z-flip7",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-z-fold6",
    to: "galaxy-z-fold7",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a06-5g",
    to: "galaxy-a07-5g",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a07-lte",
    to: "galaxy-a08-lte",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-a17-lte",
    to: "galaxy-a18",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "ONOCRA-SAMSUNG-GALAXY-A26-5G",
    to: "galaxy-a27-5g",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "SAMSUNG-GALAXYA365G",
    to: "galaxy-a37-5g",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "SAMSUNG-GALAXYA565G",
    to: "galaxy-a57-5g",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-s25-fe",
    to: "galaxy-s26-fe",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "SAMSUNG-GALAXYS25PLUS",
    to: "SAMSUNG-GALAXYS26PLUS",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-s25",
    to: "galaxy-s26",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "SAMSUNG-GALAXYS25ULTRA",
    to: "SAMSUNG-GALAXYS26ULTRA",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-z-flip7",
    to: "galaxy-z-flip8",
    relationship: "DIRECT MODEL LINEAGE",
    automatic: true,
  },
  {
    from: "galaxy-z-fold7",
    to: "galaxy-z-fold8",
    relationship: "SAME-NAME SUCCESSOR / REDESIGNED FORM FACTOR",
    automatic: true,
  },
  {
    from: "galaxy-xcover6-pro",
    to: "galaxy-xcover7-pro",
    relationship: "DIRECT PRO SUCCESSOR — SAMSUNG BUSINESS REPORT",
    automatic: true,
  },
];
