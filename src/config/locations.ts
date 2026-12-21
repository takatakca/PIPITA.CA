/**
 * Multi-location registry for the Pi Pita platform.
 *
 * Rules enforced here:
 * - `lifecycleStatus` (store lifecycle) is NOT the same as "open right now".
 *   Live open/closed is only derived when `hours.weekly` is configured.
 * - Every external destination is per-location. Global brand accounts live in
 *   `brandSocial`; a location falls back to them only when it has none.
 * - `null` means "not confirmed yet" and must render as a truthful fallback.
 *   Never invent a phone, hour, price or storefront link.
 */

import { pitaBusiness } from "@/config/business";
import { externalPresence } from "@/config/external-presence";

export type LocationLifecycle = "open" | "coming_soon" | "closed" | "temporarily_closed";

export interface LocationOrdering {
  /** Pi Pita Direct in-app ordering is available for this store. */
  direct: boolean;
  uberEats: string | null;
  doorDash: string | null;
  skip: string | null;
  tooGoodToGo: string | null;
  clover: string | null;
}

export interface LocationSocial {
  facebook: string | null;
  instagram: string | null;
  tiktok: string | null;
  x: string | null;
}

export interface LocationGoogle {
  listingUrl: string | null;
  reviewsUrl: string | null;
  directionsUrl: string | null;
  embedUrl: string | null;
  rating: number | null;
  reviewCount: number | null;
  lastSyncedAt: string | null;
}

export interface LocationSupport {
  /** Who the customer must contact for an order placed on each channel. */
  directPhone: string | null;
  directPhoneDisplay: string | null;
  email: string | null;
  marketplaceNote: boolean;
}

export interface RestaurantLocation {
  id: string;
  slug: string;
  displayName: string;
  neighborhood: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: { display: string; e164: string } | null;
  lifecycleStatus: LocationLifecycle;
  /** Short truthful note when hours are not configured. */
  statusNote: string | null;
  openingHours: Record<string, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; label: string }> | null;
  google: LocationGoogle;
  social: LocationSocial;
  ordering: LocationOrdering;
  discovery: { birdeye: string | null; restoEnLigne: string | null };
  legacy: Record<string, string>;
  support: LocationSupport;
  /** "verified" = this store's menu/prices have been confirmed for display. */
  menuScope: "verified" | "not-published";
  seo: {
    titleEn: string;
    titleFr: string;
    descriptionEn: string;
    descriptionFr: string;
    descriptionEs: string;
  };
  storyEn: string | null;
  storyFr: string | null;
}

/** Accounts that belong to the brand, not to one storefront. */
export const brandSocial = {
  facebook: externalPresence.social.facebook,
  instagram: externalPresence.social.instagram,
  tiktok: externalPresence.social.tiktok,
  x: externalPresence.social.x,
};

function mapsFor(query: string) {
  const q = encodeURIComponent(query);
  return {
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
    embedUrl: `https://www.google.com/maps?q=${q}&output=embed`,
  };
}

const emptyOrdering: LocationOrdering = {
  direct: false,
  uberEats: null,
  doorDash: null,
  skip: null,
  tooGoodToGo: null,
  clover: null,
};

const emptySocial: LocationSocial = { facebook: null, instagram: null, tiktok: null, x: null };

export const NDG_LOCATION_ID = "loc-ndg-somerled";

export const restaurantLocations: RestaurantLocation[] = [
  {
    id: NDG_LOCATION_ID,
    slug: "ndg",
    displayName: "Pi Pita — Notre-Dame-de-Grâce",
    neighborhood: "Notre-Dame-de-Grâce",
    address: pitaBusiness.address.line1,
    city: pitaBusiness.address.city,
    province: pitaBusiness.address.province,
    postalCode: pitaBusiness.address.postalCode,
    phone: { display: pitaBusiness.phone.display, e164: pitaBusiness.phone.e164 },
    lifecycleStatus: "open",
    statusNote: pitaBusiness.hours.currentStatusNote,
    openingHours: pitaBusiness.hours.weekly,
    specialHours: null,
    google: {
      listingUrl: pitaBusiness.google.listingUrl,
      reviewsUrl: pitaBusiness.google.reviewsUrl,
      directionsUrl: pitaBusiness.google.directionsUrl,
      embedUrl: pitaBusiness.google.embedUrl,
      rating: pitaBusiness.googleProfile.rating,
      reviewCount: pitaBusiness.googleProfile.reviewCount,
      lastSyncedAt: pitaBusiness.googleProfile.lastSyncedAt,
    },
    social: {
      facebook: externalPresence.social.facebookNdg,
      instagram: brandSocial.instagram,
      tiktok: brandSocial.tiktok,
      x: brandSocial.x,
    },
    ordering: {
      direct: true,
      uberEats: externalPresence.ordering.uberEats,
      doorDash: externalPresence.ordering.doorDash,
      skip: externalPresence.ordering.skip,
      tooGoodToGo: null,
      clover: null,
    },
    discovery: {
      birdeye: externalPresence.discovery.birdeye,
      restoEnLigne: externalPresence.discovery.restoEnLigne,
    },
    legacy: {},
    support: {
      directPhone: pitaBusiness.phone.e164,
      directPhoneDisplay: pitaBusiness.phone.display,
      email: null,
      marketplaceNote: true,
    },
    menuScope: "verified",
    seo: {
      titleEn: "Pi Pita NDG — 6280 Av. Somerled, Montréal",
      titleFr: "Pi Pita NDG — 6280 av. Somerled, Montréal",
      descriptionEn:
        "Pi Pita NDG is at 6280 Somerled Avenue. On2GO lists 6284. Call before ordering to confirm where to pick up your food.",
      descriptionFr:
        "Pi Pita NDG est au 6280, avenue Somerled. On2GO indique le 6284. Appelez avant de commander pour confirmer le lieu de ramassage.",
      descriptionEs:
        "Pi Pita NDG está en el 6280 de la avenida Somerled. On2GO indica el 6284. Llame antes de hacer su pedido para confirmar dónde recogerlo.",
    },
    storyEn: null,
    storyFr: null,
  },
  {
    id: "loc-saint-leonard",
    slug: "saint-leonard",
    displayName: "Pi Pita — Saint-Léonard",
    neighborhood: "Saint-Léonard",
    address: "5839 Rue Jean-Talon E",
    city: "Montréal",
    province: "QC",
    postalCode: "H1S 1M4",
    phone: { display: pitaBusiness.phone.display, e164: pitaBusiness.phone.e164 },
    lifecycleStatus: "open",
    statusNote: null,
    openingHours: pitaBusiness.hours.weekly,
    specialHours: null,
    google: {
      listingUrl: null,
      reviewsUrl: null,
      ...mapsFor("Pi Pita, 5839 Rue Jean-Talon E, Montréal, QC H1S 1M4"),
      rating: null,
      reviewCount: null,
      lastSyncedAt: null,
    },
    social: emptySocial,
    ordering: emptyOrdering,
    discovery: { birdeye: null, restoEnLigne: null },
    legacy: {},
    support: {
      directPhone: pitaBusiness.phone.e164,
      directPhoneDisplay: pitaBusiness.phone.display,
      email: null,
      marketplaceNote: false,
    },
    menuScope: "not-published",
    seo: {
      titleEn: "Pi Pita Saint-Léonard — 5839 Rue Jean-Talon E, Montréal",
      titleFr: "Pi Pita Saint-Léonard — 5839 rue Jean-Talon E, Montréal",
      descriptionEn:
        "Pi Pita Saint-Léonard offers counter service only. Call to check today’s menu and prices before you visit.",
      descriptionFr:
        "Pi Pita Saint-Léonard offre le service au comptoir seulement. Appelez pour connaître le menu et les prix du jour avant de vous déplacer.",
      descriptionEs:
        "Pi Pita Saint-Léonard solo atiende en el mostrador. Llame antes de venir para consultar el menú y los precios del día.",
    },
    storyEn: null,
    storyFr: null,
  },
];

export const openLocations = restaurantLocations.filter((l) => l.lifecycleStatus === "open");
export const comingSoonLocations = restaurantLocations.filter(
  (l) => l.lifecycleStatus === "coming_soon",
);
export const pastLocations = restaurantLocations.filter(
  (l) => l.lifecycleStatus === "closed" || l.lifecycleStatus === "temporarily_closed",
);

export function locationBySlug(slug: string) {
  return restaurantLocations.find((l) => l.slug === slug);
}

export function locationById(id: string) {
  return restaurantLocations.find((l) => l.id === id);
}

/** Only OPEN stores with Pi Pita Direct enabled can start an in-app order. */
export function canOrder(loc: RestaurantLocation) {
  return loc.lifecycleStatus === "open" && loc.ordering.direct;
}

export function locationSocial(loc: RestaurantLocation) {
  return {
    facebook: loc.social.facebook ?? brandSocial.facebook,
    instagram: loc.social.instagram ?? brandSocial.instagram,
    tiktok: loc.social.tiktok ?? brandSocial.tiktok,
    x: loc.social.x ?? brandSocial.x,
  };
}

export const defaultLocation = restaurantLocations[0]!;
