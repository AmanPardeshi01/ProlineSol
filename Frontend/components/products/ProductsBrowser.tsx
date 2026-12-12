"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AddToCart } from "@/components/cart/AddToCart";
import { useCatalogue } from "@/components/catalogue/CatalogueProvider";
import { GroupGrid } from "@/components/products/GroupGrid";
import { ImageSlot } from "@/components/products/ImageSlot";
import type { Product, ProductGroup } from "@/lib/products";

type Hit = { product: Product; group: ProductGroup };

/** Lowercases, removes accents and turns punctuation into spaces, so "AB-123" matches "ab 123". */
function normalise(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Search across the live catalogue. Every word typed must appear in a product's name, description, part number, brand or category. */
export function ProductsBrowser() {
  const { groups } = useCatalogue();
  const [query, setQuery] = useState("");
  const terms = useMemo(() => normalise(query).split(" ").filter(Boolean), [query]);
  const searching = terms.length > 0;

  const hits = useMemo<Hit[]>(() => {
    if (terms.length === 0) return [];
    const found: Hit[] = [];
    for (const group of groups) {
      for (const product of group.products) {
        const haystack = normalise(
          [product.name, product.description, product.partNumber, product.brand, group.title]
            .filter(Boolean)
            .join(" "),
        );
        if (terms.every((term) => haystack.includes(term))) {
          found.push({ product, group });
        }
      }
    }
    return found;
  }, [groups, terms]);

  return (
    <>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-10 max-w-2xl">
        <label htmlFor="product-search" className="label">
          Search products
        </label>
        <div className="flex flex-wrap gap-3">
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, part number, brand or category"
            autoComplete="off"
            className="input min-w-0 flex-1"
          />
          {query !== "" && (
            <button type="button" onClick={() => setQuery("")} className="btn btn-outline shrink-0">
              Clear
            </button>
          )}
        </div>
      </form>

      <div role="status" aria-live="polite" className="mb-6 text-sm font-semibold text-navy">
        {searching &&
          (hits.length > 0
            ? `${hits.length} ${hits.length === 1 ? "product" : "products"} found`
            : "No products match your search. Try fewer words or a part number.")}
      </div>

      {searching ? (
        <ul className="grid gap-5 sm:grid-cols-2">
          {hits.map(({ product, group }) => (
            <li
              key={product.id}
              className="surface flex h-full flex-col gap-4 overflow-hidden rounded-[1.75rem] p-7"
            >
              <div className="-mx-7 -mt-7 mb-2 h-40 overflow-hidden">
                <ImageSlot src={product.image} alt={product.name} icon={group.icon} className="h-40" />
              </div>
              <Link
                href={`/products/${group.slug}`}
                className="text-xs font-semibold text-leaf-dark hover:underline"
              >
                {group.title}
              </Link>
              <h2 className="text-xl">{product.name}</h2>
              <p className="text-sm">{product.description}</p>
              {product.partNumber && <p className="text-xs">Part no. {product.partNumber}</p>}
              <div className="mt-auto pt-3">
                <AddToCart productId={product.id} name={product.name} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <GroupGrid />
      )}
    </>
  );
}
