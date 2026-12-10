import { currentOrigin } from "@/lib/brand/current";

/** Pi Pita's own address (the default brand). Other brands: `src/config/brands.ts`. */
export const SITE_URL = "https://pipita.ca";

/**
 * Absolute URL on the site the visitor is on: the brand picked by the domain (`src/config/brands.ts`), e.g.
 * "/menu" -> "https://pipita.ca/menu" on pipita.ca, "https://other-brand.example/menu" on another brand.
 */
export function canonicalUrl(path: string): string {
  const origin = currentOrigin();
  if (path === "/" || path === "") return `${origin}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalized}`;
}
