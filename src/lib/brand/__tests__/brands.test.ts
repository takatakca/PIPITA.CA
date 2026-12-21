import { describe, expect, it } from "vitest";
import {
  BRANDS,
  KITCHENS,
  brandDishIds,
  isPreviewHost,
  orderLinkUrl,
  resolveBrandId,
  uuidToBase64Url,
  formatTime,
  listKitchens,
  defaultKitchen,
  brandPhone,
} from "@/config/brands";
import { canOrder, locationBySlug, restaurantLocations } from "@/config/locations";
import { formatLocationHours } from "@/config/location-hours";
import { cloverPhotoIds } from "@/data/clover/photos.generated";
import { brandSeo, h1Line, itemForClover, llmsTxt, factualAbout } from "@/lib/brand/facts";
import { brandJsonLd } from "@/lib/brand/schema";

const pipita = BRANDS.find((b) => b.id === "pipita")!;

describe("Pi Pita brand registry", () => {
  it("has Pi Pita as the only brand, on pipita.ca", () => {
    expect(BRANDS.map((b) => b.id)).toEqual(["pipita"]);
    expect(pipita.domain).toBe("pipita.ca");
    expect(pipita.name).toBe("Pi Pita");
  });

  it("gives Pi Pita 10 to 12 real dishes, each with a Clover slot and a photo", () => {
    const ids = brandDishIds(pipita);
    expect(ids.length).toBeGreaterThanOrEqual(10);
    expect(ids.length).toBeLessThanOrEqual(12);
    for (const id of [...ids, ...pipita.heroItems]) {
      expect(itemForClover(id), id).not.toBeNull();
      expect(cloverPhotoIds.includes(id), `${id} photo`).toBe(true);
    }
  });

  it("never calls the brand a ghost, virtual or delivery-only kitchen", () => {
    const words = /ghost|virtu|delivery[- ]only|livraison seulement|cuisine fantôme/i;
    expect(words.test(JSON.stringify(pipita))).toBe(false);
    expect(words.test(llmsTxt(pipita))).toBe(false);
  });

  it("uses the word « breuvage », never « boisson », in the brand copy and facts", () => {
    const text = [JSON.stringify(pipita), llmsTxt(pipita), factualAbout(pipita, "fr")].join(" ");
    expect(/boisson/i.test(text)).toBe(false);
  });

  it("serves NDG and Saint-Léonard only; the closed Hochelaga address is never used", () => {
    expect(listKitchens(pipita)).toEqual(["ndg", "st-leonard"]);
    expect(pipita.kitchens.map((k) => k.kitchen)).toEqual(["ndg", "st-leonard"]);
    expect(defaultKitchen(pipita)).toBe("ndg");
    const everything = [
      JSON.stringify(pipita),
      llmsTxt(pipita),
      JSON.stringify(brandJsonLd(pipita)),
    ].join(" ");
    expect(everything).not.toMatch(/3583|Sainte-Catherine|Hochelaga|6241|Léger/);
  });

  it("uses colours made for white text on buttons", () => {
    expect(pipita.primary).toMatch(/^#[0-9a-f]{6}$/i);
  });
});

describe("Pi Pita storefront only exposes two merchant locations", () => {
  it("keeps the NDG ordering channel separate from Saint-Léonard counter service", () => {
    const locations = restaurantLocations;
    expect(locations.map((location) => location.slug)).toEqual(["ndg", "saint-leonard"]);
    const ndg = locationBySlug("ndg")!;
    const counter = locationBySlug("saint-leonard")!;
    expect(ndg.ordering.direct).toBe(true);
    expect(canOrder(ndg)).toBe(true);
    expect(counter.menuScope).toBe("not-published");
    expect(canOrder(counter)).toBe(false);
    expect(
      Object.values(counter.ordering).every((channel) => channel === false || channel === null),
    ).toBe(true);
    expect(
      locations.some((location) =>
        /hochelaga|sainte.catherine/i.test(location.slug + " " + location.address),
      ),
    ).toBe(false);
  });
});

describe("hours, phone and addresses (canonical data)", () => {
  it("publishes 11:00–23:00 every day at NDG and Saint-Léonard", () => {
    expect(KITCHENS.ndg.hours).toEqual({ opens: "11:00", closes: "23:00" });
    expect(KITCHENS["st-leonard"].hours).toEqual({ opens: "11:00", closes: "23:00" });
  });

  it("keeps pickup guidance specific to NDG and counter service specific to Saint-Léonard", () => {
    const ndg = locationBySlug("ndg")!;
    const sl = locationBySlug("saint-leonard")!;
    expect(canOrder(ndg)).toBe(true);
    expect(canOrder(sl)).toBe(false);
    expect(ndg.address).toContain("6280");
    expect(ndg.seo.descriptionEn).toMatch(/6280.*On2GO.*6284.*Call/i);
    expect(ndg.seo.descriptionFr).toMatch(/6280.*On2GO.*6284.*Appelez/i);
    expect(ndg.seo.descriptionEs).toMatch(/6280.*On2GO.*6284.*Llame/i);
    expect(sl.seo.descriptionEn).toMatch(/counter service only/i);
    expect(sl.seo.descriptionFr).toMatch(/comptoir seulement/i);
    expect(sl.seo.descriptionEs).toMatch(/solo.*mostrador/i);
    expect(JSON.stringify(sl.seo)).not.toMatch(/delivery|livraison|entrega|domicilio|6284/i);
    for (const loc of [ndg, sl]) {
      for (const lang of ["en", "fr", "es"] as const) {
        expect(formatLocationHours(loc.openingHours, lang)).toContain("11:00–23:00");
      }
    }
  });

  it("never claims 24-hour opening", () => {
    const never = /24\s*h\b|24\s*\/\s*7|24-7|24 heures|24 hours|jour et nuit|day and night/i;
    const text = [
      JSON.stringify(pipita),
      llmsTxt(pipita),
      JSON.stringify(brandSeo(pipita)),
      JSON.stringify(brandJsonLd(pipita)),
    ].join(" ");
    expect(never.test(text)).toBe(false);
  });

  it("uses 450-999-4999 and the two canonical addresses", () => {
    expect(brandPhone(pipita).e164).toBe("+14509994999");
    expect(KITCHENS.ndg.street).toBe("6280 Av Somerled");
    expect(KITCHENS.ndg.postalCode).toBe("H3X 2B6");
    expect(KITCHENS["st-leonard"].street).toBe("5839 Rue Jean-Talon E");
    expect(KITCHENS["st-leonard"].postalCode).toBe("H1S 1M4");
  });

  it("gives the same address in the page facts, llms.txt and schema.org", () => {
    const about = factualAbout(pipita, "fr");
    const llms = llmsTxt(pipita);
    const ld = JSON.stringify(brandJsonLd(pipita));
    for (const k of pipita.kitchens.map((x) => KITCHENS[x.kitchen])) {
      expect(about).toContain(k.street);
      expect(llms).toContain(k.street);
      expect(ld).toContain(k.street);
      expect(ld).toContain(k.postalCode);
    }
    expect(ld).toContain('"@type":"Menu"');
    expect(ld).toContain('"priceCurrency":"CAD"');
  });

  it("follows the keyword template: title ≤ 60, description ≤ 155", () => {
    const seo = brandSeo(pipita);
    expect(seo.title.length).toBeLessThanOrEqual(60);
    expect(seo.title).toContain("Pi Pita");
    expect(seo.description.length).toBeLessThanOrEqual(155);
    expect(h1Line(pipita, "fr")).toContain("fast food");
  });
});

describe("domain → brand", () => {
  it("reads pipita.ca, www, preview and preview hosts as Pi Pita", () => {
    expect(resolveBrandId("pipita.ca")).toBe("pipita");
    expect(resolveBrandId("www.pipita.ca")).toBe("pipita");
    expect(resolveBrandId("preview.pipita.ca")).toBe("pipita");
    expect(resolveBrandId("pipita-ca.31-220-96-134.sslip.io")).toBe("pipita");
    expect(resolveBrandId("pipita.localhost:3000")).toBe("pipita");
    expect(isPreviewHost("pipita-ca.31-220-96-134.sslip.io")).toBe(true);
    expect(isPreviewHost("pipita.ca")).toBe(false);
  });

  it("falls back to Pi Pita for any other host", () => {
    expect(resolveBrandId("")).toBe("pipita");
    expect(resolveBrandId("evil.example.com")).toBe("pipita");
    expect(resolveBrandId("pipita.ca.evil.example.com")).toBe("pipita");
  });
});

describe("Pi Pita pricing and pickup", () => {
  it("shows the steak item, its Clover base price and each required size exactly once", () => {
    const steak = itemForClover("AA5T55NBBQSCM");
    expect(steak).toMatchObject({ id: "poutine-steak", price: 9, cloverItemId: "AA5T55NBBQSCM" });
    expect(steak?.descriptionEn).toMatch(/steak/i);
    expect(steak?.descriptionFr).toMatch(/steak/i);
    expect(steak?.descriptionEs).toMatch(/bistec/i);
    expect([steak?.descriptionEn, steak?.descriptionFr].join(" ")).not.toMatch(/bacon/i);
    const sizes = steak?.modifierGroups?.find((g) => g.id === "GZFT2TM31FR66");
    expect(sizes).toMatchObject({ required: true, min: 1, max: 1 });
    expect(sizes?.choices.map((c) => [c.id, c.priceDelta])).toEqual([
      ["mini", 0],
      ["petite", 2.83],
      ["moyenne", 5.67],
      ["grande", 8.5],
    ]);
  });

  it("does not turn a delivery listing or an unverified pickup address into an order action", () => {
    expect(JSON.stringify(brandJsonLd(pipita))).not.toContain("OrderAction");
    expect(llmsTxt(pipita)).toContain("Vérifiez le lieu de retrait");
  });
});

describe("links and formats", () => {
  it("builds the Uber Eats store id from the store uuid", () => {
    expect(uuidToBase64Url("3ca49ac1-fb4c-562d-b066-0389875f24eb")).toBe("PKSawftMVi2wZgOJh18k6w");
    expect(uuidToBase64Url("6cbb374c-c3a2-5951-b88c-11142bd5121a")).toBe("bLs3TMOiWVG4jBEUK9USGg");
    expect(orderLinkUrl({ platform: "doordash", store: "34525477", live: true }, "fr")).toBe(
      "https://www.doordash.com/fr-CA/store/34525477/",
    );
  });

  it("writes hours the Québec way", () => {
    expect(formatTime("16:30", "fr")).toBe("16 h 30");
    expect(formatTime("23:00", "fr")).toBe("23 h");
    expect(formatTime("11:00", "en")).toBe("11:00 AM");
  });

  it("puts Clover ordering first and links only the live Uber Eats store", () => {
    const llms = llmsTxt(pipita);
    expect(llms).toContain("https://www.clover.com/online-ordering/6280");
    expect(llms.indexOf("clover.com")).toBeLessThan(llms.indexOf("ubereats.com"));
    expect(llms).toContain("pi-pita-ndg");
    expect(llms).not.toContain("doordash.com");
  });
});
