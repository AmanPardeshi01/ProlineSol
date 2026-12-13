"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { apiUrl, assetUrl } from "@/lib/api";
import type { IconName } from "@/lib/data";
import { PRODUCT_GROUPS, type Product, type ProductGroup } from "@/lib/products";

export type CatalogueValue = {
  groups: ProductGroup[];
  /** True once the live catalogue from the backend has replaced the built-in seed data. */
  live: boolean;
  findGroup: (slug: string) => ProductGroup | undefined;
  findProduct: (id: string) => { product: Product; group: ProductGroup } | undefined;
};

function makeCatalogue(groups: ProductGroup[], live: boolean): CatalogueValue {
  const bySlug = new Map<string, ProductGroup>();
  const byId = new Map<string, { product: Product; group: ProductGroup }>();
  for (const group of groups) {
    bySlug.set(group.slug, group);
    for (const product of group.products) {
      byId.set(product.id, { product, group });
    }
  }
  return {
    groups,
    live,
    findGroup: (slug) => bySlug.get(slug),
    findProduct: (id) => byId.get(id),
  };
}

const SEED = makeCatalogue(PRODUCT_GROUPS, false);
const CatalogueContext = createContext<CatalogueValue>(SEED);

const text = (v: unknown): string | undefined =>
  typeof v === "string" && v !== "" ? v : undefined;

/** Checks the shape of the API response. Returns null if anything is unexpected, so the seed data stays in use. */
function parseLive(raw: unknown): ProductGroup[] | null {
  if (!Array.isArray(raw)) return null;
  const groups: ProductGroup[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") return null;
    const g = entry as Record<string, unknown>;
    if (typeof g.slug !== "string" || typeof g.title !== "string" || !Array.isArray(g.products)) {
      return null;
    }
    const products: Product[] = [];
    for (const p of g.products) {
      if (!p || typeof p !== "object") return null;
      const item = p as Record<string, unknown>;
      if (typeof item.id !== "string" || typeof item.name !== "string") return null;
      products.push({
        id: item.id,
        name: item.name,
        description: typeof item.description === "string" ? item.description : "",
        image: assetUrl(text(item.image)),
        partNumber: text(item.partNumber),
        brand: text(item.brand),
        leadTime: text(item.leadTime),
      });
    }
    groups.push({
      slug: g.slug,
      title: g.title,
      icon: (text(g.icon) ?? "panel") as IconName,
      summary: typeof g.summary === "string" ? g.summary : "",
      image: assetUrl(text(g.image)),
      products,
    });
  }
  return groups;
}

/**
 * Supplies the product catalogue to the storefront. The first render uses the
 * built-in seed data, so static pages are complete without JavaScript. The
 * live catalogue then loads from the backend and replaces it. If the backend
 * cannot be reached, the seed data stays in use.
 */
export function CatalogueProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<CatalogueValue>(SEED);

  useEffect(() => {
    const controller = new AbortController();
    fetch(apiUrl("api/catalogue.php"), {
      signal: controller.signal,
      cache: "no-store",
      headers: { Accept: "application/json" },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: unknown) => {
        const body = json as { ok?: boolean; groups?: unknown } | null;
        const groups = body?.ok ? parseLive(body.groups) : null;
        if (groups) setValue(makeCatalogue(groups, true));
      })
      .catch(() => {
        // Keep the seed catalogue. Aborted requests on unmount also land here.
      });
    return () => controller.abort();
  }, []);

  return <CatalogueContext.Provider value={value}>{children}</CatalogueContext.Provider>;
}

export function useCatalogue(): CatalogueValue {
  return useContext(CatalogueContext);
}
