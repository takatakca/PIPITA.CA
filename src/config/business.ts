/**
 * Canonical customer-facing business record for the Pi Pita website (pipita.ca).
 *
 * Single source of truth: no component may hardcode the address, phone,
 * Google identity or social URLs. Values marked `null` are NOT confirmed and
 * must render as a truthful fallback rather than an invented value.
 *
 * Company facts come from COMPANY-INFORMATION.md (fichier maître v3).
 */

import { currentBrandSameAs } from "@/config/external-presence";

export interface GoogleProfileSnapshot {
  /** Owner-supplied Google listing values. Replace with a live sync later. */
  rating: number | null;
  reviewCount: number | null;
  priceRange: string | null;
  /** ISO date of the last verified read of the Google listing. */
  lastSyncedAt: string | null;
}

export type DayKey =
  "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

export interface HoursConfig {
  /** null = weekly hours not confirmed yet. Never invent a schedule. */
  weekly: Record<DayKey, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; opens: string; closes: string }> | null;
  holidayHours: Array<{ date: string; label: string; closed: boolean }> | null;
  temporaryClosure: { from: string; to: string | null; reason: string } | null;
  /** Short status string as last seen on the Google listing. */
  currentStatusNote: string | null;
}

const e164 = "+14509994999";

/** 11:00–23:00, every day per Matt's Pi Pita directive (2026-12-05); the 16:00–03:00 exception is for PPP NDG, not Pi Pita. */
const dailyHours = { opens: "11:00", closes: "23:00" };
const weekly: Record<DayKey, { opens: string; closes: string }[]> = {
  monday: [dailyHours],
  tuesday: [dailyHours],
  wednesday: [dailyHours],
  thursday: [dailyHours],
  friday: [dailyHours],
  saturday: [dailyHours],
  sunday: [dailyHours],
};

export const pitaBusiness = {
  brandName: "Pi Pita",
  locationName: "Notre-Dame-de-Grâce",
  shortLocationName: "NDG",
  displayName: "Pi Pita (Notre-Dame-de-Grâce)",
  neighbourhood: "Notre-Dame-de-Grâce",

  address: {
    line1: "6280 Av. Somerled",
    city: "Montréal",
    province: "QC",
    postalCode: "H3X 2B6",
    country: "Canada",
    get oneLine() {
      return "6280 Av. Somerled, Montréal, QC H3X 2B6";
    },
  },

  phone: {
    display: "(450) 999-4999",
    e164,
    href: `tel:${e164}`,
  },

  /** Dedicated AI ordering line — null until provisioned. */
  aiOrderPhone: null as { display: string; e164: string; href: string } | null,

  website: "https://pipita.ca/",

  google: {
    // Pi Pita NDG listing (owner-managed). The long Google ids are not published here until verified.
    fid: null as string | null,
    ludocid: null as string | null,
    listingUrl:
      "https://www.google.com/maps/place/Pi+Pita+Montreal+NOTRE+DAME+DE+GRACE/@45.4706363,-73.6353467,17z",
    reviewsUrl:
      "https://www.google.com/maps/place/Pi+Pita+Montreal+NOTRE+DAME+DE+GRACE/@45.4706363,-73.6353467,17z",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Pi Pita, 6280 Av. Somerled, Montréal, QC H3X 2B6"),
    embedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent("Pi Pita, 6280 Av. Somerled, Montréal, QC H3X 2B6") +
      "&output=embed",
  },

  /** No rating is published until the Google profile is synced and approved by the owner. */
  googleProfile: {
    rating: null,
    reviewCount: null,
    priceRange: "$10–20",
    lastSyncedAt: null,
  } as GoogleProfileSnapshot,

  hours: {
    weekly,
    specialHours: null,
    holidayHours: null,
    temporaryClosure: null,
    currentStatusNote: null,
  } satisfies HoursConfig,

  serviceOptions: [
    { id: "pickup", en: "Pickup", fr: "Cueillette" },
    { id: "delivery", en: "Delivery", fr: "Livraison" },
  ],

  /** Only accounts confirmed in the Pi Pita master file. null = not created / not confirmed. */
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
    pinterest: null as string | null,
    tiktok: "https://www.tiktok.com/@pipita.ca" as string | null,
  },
} as const;

/** Only current Pi Pita profiles. */
export const businessSameAs = [pitaBusiness.website, ...currentBrandSameAs].filter(
  (u): u is string => Boolean(u),
);

/** Restaurant / LocalBusiness JSON-LD built only from confirmed fields. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: pitaBusiness.displayName,
    url: pitaBusiness.website,
    logo: new URL("/brand/pipita-logo.webp", pitaBusiness.website).href,
    telephone: pitaBusiness.phone.e164,
    priceRange: pitaBusiness.googleProfile.priceRange ?? undefined,
    servesCuisine: ["Lebanese", "Shawarma", "Shish taouk", "Pita"],
    address: {
      "@type": "PostalAddress",
      streetAddress: pitaBusiness.address.line1,
      addressLocality: pitaBusiness.address.city,
      addressRegion: pitaBusiness.address.province,
      postalCode: pitaBusiness.address.postalCode,
      addressCountry: "CA",
    },
    hasMap: pitaBusiness.google.listingUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: dailyHours.opens,
        closes: dailyHours.closes,
      },
    ],
    sameAs: businessSameAs,
  };
}
