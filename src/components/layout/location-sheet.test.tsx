import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { LocationSheet } from "./location-sheet";

const ui = vi.hoisted(() => ({ language: "en" }));

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    params,
    children,
  }: {
    to: string;
    params?: { slug: string };
    children: ReactNode;
  }) => <a href={params ? to.replace("$slug", params.slug) : to}>{children}</a>,
}));

vi.mock("@/context/pita-store", () => ({
  usePita: () => ({
    locationSheetOpen: true,
    closeLocationSheet: vi.fn(),
    mode: "pickup",
    setMode: vi.fn(),
    setSelectedLocationId: vi.fn(),
    t: (en: string, fr: string, es?: string) => {
      if (ui.language === "fr") return fr;
      return ui.language === "es" ? es || en : en;
    },
  }),
  useSelectedRestaurantLocation: () => ({ id: "loc-ndg-somerled" }),
}));

describe("Pi Pita location sheet", () => {
  it.each([
    ["en", "Choose a location", "Pickup", "Delivery", "Order", "View details"],
    ["fr", "Choisir un emplacement", "Cueillette", "Livraison", "Commander", "Voir les détails"],
    ["es", "Elige una sucursal", "Recogida", "Entrega", "Pedir", "Ver detalles"],
  ])(
    "shows the two kitchens and their localized actions in %s",
    (lang, title, pickup, delivery, order, details) => {
      ui.language = lang;
      const html = renderToStaticMarkup(<LocationSheet />);

      expect(html).toContain(`aria-label="${title}"`);
      expect(html).toContain(`>${pickup}</button>`);
      expect(html).toContain(`>${delivery}</button>`);
      expect(html).toContain("6280 Av. Somerled");
      expect(html).toContain("5839 Rue Jean-Talon E");
      expect(html).toContain(`href="/locations/ndg">${order}</a>`);
      expect(html).toContain(`href="/locations/saint-leonard">${details}</a>`);
      expect(html.match(/href="\/locations\//g)).toHaveLength(2);
    },
  );
});
