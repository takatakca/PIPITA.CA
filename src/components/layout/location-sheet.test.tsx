import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { BrandProvider } from "@/context/brand";
import { LocationSheet } from "./location-sheet";

const ui = vi.hoisted(() => ({ index: 0 }));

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
vi.mock("@/lib/use-dialog-keyboard", () => ({ useDialogKeyboard: () => undefined }));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    locationSheetOpen: true,
    closeLocationSheet: vi.fn(),
    mode: "pickup",
    setMode: vi.fn(),
    setSelectedLocationId: vi.fn(),
    lang: ["en", "fr", "es"][ui.index],
    t: (...choices: string[]) => choices[ui.index] ?? choices[0],
  }),
  useSelectedRestaurantLocation: () => ({ id: "loc-montreal-nord" }),
}));

describe("Location sheet storefront", () => {
  it.each([
    [0, "Order from Notre-Dame-de-Grâce", "counter service only"],
    [1, "Commander à Notre-Dame-de-Grâce", "service au comptoir seulement"],
    [2, "Pedir en Notre-Dame-de-Grâce", "solo atiende en el mostrador"],
  ] as const)(
    "keeps the Pi Pita selector within its own kitchens in locale %i",
    (index, order, note) => {
      ui.index = index;
      const page = renderToStaticMarkup(
        <BrandProvider brandId="pipita">
          <LocationSheet />
        </BrandProvider>,
      );
      expect(page).toContain(order);
      expect(page).toContain(note);
      expect(page).toContain("6280 Av. Somerled");
      expect(page).toContain("5839 Rue Jean-Talon E");
      expect(page).toContain('href="/locations/ndg"');
      expect(page).toContain('href="/locations/saint-leonard"');
      expect(page).not.toContain('href="/locations/montreal-nord"');
      expect(page).not.toContain('href="/locations/sainte-catherine"');
      expect(page).not.toContain("Votre PPP");
    },
  );

  it("keeps the existing shared selector on PPP", () => {
    ui.index = 0;
    const page = renderToStaticMarkup(
      <BrandProvider brandId="ppp">
        <LocationSheet />
      </BrandProvider>,
    );
    expect(page).toContain("Your PPP");
    expect(page).toContain("Opening soon");
    expect(page).toContain("Closed locations");
    expect(page).not.toContain("Order from Notre-Dame-de-Grâce");
  });
});
