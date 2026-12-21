/**
 * Single customer-facing registry of every external Pi Pita destination.
 *
 * Canonical business truth (address / phone / brand) lives in
 * `src/config/business.ts`. Nothing here may override it: marketplaces and
 * directories are links, never authority.
 */

import { orderLinkUrl } from "@/config/brands";

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

/** Strips marketing/tracking params while keeping the store path intact. */
function clean(url: string) {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) {
      if (/^(srsltid|utm_|_t$|_r$|mibextid|pl$|fbclid|gclid|s$|t$)/i.test(key)) {
        u.searchParams.delete(key);
      }
    }
    return u.toString().replace(/\?$/, "");
  } catch {
    return url;
  }
}

export const orderingChannels: OrderingChannelConfig[] = [
  {
    id: "uber_eats",
    name: "Uber Eats",
    // Pi Pita NDG store (visible on Uber Eats). DoorDash NDG and Skip are not linked until verified live.
    orderingUrl: orderLinkUrl(
      {
        platform: "ubereats",
        uuid: "c8390129-1c18-5c51-800e-d9be32a865a3",
        slug: "pi-pita-ndg",
        live: true,
      },
      "fr",
    ),
    supportUrl: "https://help.uber.com/ubereats",
    trackingUrl: "https://www.ubereats.com/orders",
    logo: "/brands/uber-eats.svg",
    labelEn: "Order on Uber Eats",
    labelFr: "Commander sur Uber Eats",
  },
];

export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: orderingChannels[0]!.orderingUrl as string | null,
    doorDash: null as string | null,
    skip: null as string | null,
  },
  /** Only confirmed accounts (Pi Pita master file). null = not created / not confirmed. */
  social: {
    facebook: null as string | null,
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: "https://www.tiktok.com/@pipita.ca" as string | null,
    x: null as string | null,
  },
  discovery: {
    google:
      "https://www.google.com/maps/place/Pi+Pita+Montreal+NOTRE+DAME+DE+GRACE/@45.4706363,-73.6353467,17z",
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
    tripadvisorNdg:
      "https://www.tripadvisor.ca/Restaurant_Review-g155032-d34761165-Reviews-Pi_Pita_Notre_Dame_de_Grace-Montreal_Quebec.html",
    yellowPagesNdg: "https://www.yellowpages.ca/bus/Quebec/Montreal/Pi-Pita-NDG/104502788.html",
    yellowPagesSl:
      "https://www.yellowpages.ca/bus/Quebec/Montreal/Pi-Pita-Saint-Leonard/105498742.html",
    appleMapsNdg: "https://maps.apple.com/place?place-id=I90B6D6F7B3BA745C",
    cylexNdg: "https://www.cylex-canada.ca/company/pi-pita-25194180.html",
    cylexSl: "https://www.cylex-canada.ca/company/pi-pita-25194181.html",
  },
  /** Nothing legacy to keep for Pi Pita: the closed 3583 Sainte-Catherine E and 6241 Léger addresses are never used. */
  legacy: {} as Record<string, string>,
} as const;

/** Brand social profiles safe to publish in structured data (confirmed ones only). */
export const currentBrandSameAs: string[] = [
  externalPresence.social.facebook,
  externalPresence.social.facebookNdg,
  externalPresence.social.instagram,
  externalPresence.social.tiktok,
  externalPresence.social.x,
  externalPresence.discovery.tripadvisorNdg,
  externalPresence.discovery.yellowPagesNdg,
  externalPresence.discovery.yellowPagesSl,
].filter((u): u is string => Boolean(u));
