/**
 * PROVIDER <-> Pi Pita MENU MAPPING TABLES
 *
 * Provider ids can change; Pi Pita ids are permanent because they appear in
 * customer links, favourites, order history and SEO. So we never let a
 * provider id become the customer-facing id: we map it.
 *
 * `providerCategoryRef` / `providerProductRef` are null until a real sync has
 * supplied them. Nothing here is invented.
 */

export interface CategoryMapping {
  /** Permanent Pi Pita category id, e.g. "cat-pizza". */
  pitaCategoryId: string;
  /** Provider category ref_id. Null = not mapped yet. */
  providerCategoryRef: string | null;
  /** Provider wording, kept for operators only — never shown to customers. */
  providerLabel: string | null;
}

export interface ProductMapping {
  /** Permanent Pi Pita product id (slug used in customer URLs). */
  pitaProductId: string;
  /** Provider product ref_id. Null = not mapped yet. */
  providerProductRef: string | null;
  /** Store this mapping belongs to; null = applies to every store. */
  locationId: string | null;
}

export interface ModifierMapping {
  pitaModifierId: string;
  providerModifierRef: string | null;
  /** Modifier group this option belongs to, Pi Pita-side. */
  pitaGroupId: string | null;
}

/**
 * Pi Pita category registry with room for the provider's own naming.
 * Example: Food Hub "Fast Food" -> Pi Pita "Combos". Operators edit the
 * provider side; the customer side never moves.
 */
export const categoryMappings: CategoryMapping[] = [
  "cat-fried-chicken",
  "cat-wings-nuggets",
  "cat-trios",
  "cat-family-combos",
  "cat-pizza",
  "cat-double-pizza",
  "cat-promo-pizza",
  "cat-subs",
  "cat-fries-poutine",
  "cat-snack-bar",
  "cat-pita-plates",
  "cat-salads",
  "cat-mexican",
  "cat-pasta",
  "cat-desserts",
  "cat-drinks",
  "cat-extras",
].map((id) => ({ pitaCategoryId: id, providerCategoryRef: null, providerLabel: null }));

export const productMappings: ProductMapping[] = [];

export const modifierMappings: ModifierMapping[] = [];

/* --------------------------------------------------------------- lookups */

export function pitaCategoryForProviderRef(ref: string): string | null {
  return categoryMappings.find((m) => m.providerCategoryRef === ref)?.pitaCategoryId ?? null;
}

export function providerRefForPitaCategory(pitaCategoryId: string): string | null {
  return (
    categoryMappings.find((m) => m.pitaCategoryId === pitaCategoryId)?.providerCategoryRef ?? null
  );
}

export function pitaProductForProviderRef(ref: string, locationId: string | null): string | null {
  const scoped = productMappings.find(
    (m) => m.providerProductRef === ref && m.locationId === locationId,
  );
  const global = productMappings.find((m) => m.providerProductRef === ref && m.locationId === null);
  return scoped?.pitaProductId ?? global?.pitaProductId ?? null;
}

export function providerRefForPitaProduct(
  pitaProductId: string,
  locationId: string | null,
): string | null {
  const scoped = productMappings.find(
    (m) => m.pitaProductId === pitaProductId && m.locationId === locationId,
  );
  const global = productMappings.find(
    (m) => m.pitaProductId === pitaProductId && m.locationId === null,
  );
  return scoped?.providerProductRef ?? global?.providerProductRef ?? null;
}

export function pitaModifierForProviderRef(ref: string): string | null {
  return modifierMappings.find((m) => m.providerModifierRef === ref)?.pitaModifierId ?? null;
}

export interface MappingCoverage {
  categoriesMapped: number;
  categoriesTotal: number;
  productsMapped: number;
  modifiersMapped: number;
}

export function mappingCoverage(): MappingCoverage {
  return {
    categoriesMapped: categoryMappings.filter((m) => m.providerCategoryRef).length,
    categoriesTotal: categoryMappings.length,
    productsMapped: productMappings.filter((m) => m.providerProductRef).length,
    modifiersMapped: modifierMappings.filter((m) => m.providerModifierRef).length,
  };
}
