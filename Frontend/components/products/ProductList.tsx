"use client";

import { AddToCart } from "@/components/cart/AddToCart";
import { useCatalogue } from "@/components/catalogue/CatalogueProvider";
import { ImageSlot } from "@/components/products/ImageSlot";
import { Reveal } from "@/components/Reveal";

export function ProductList({ slug }: { slug: string }) {
  const { findGroup } = useCatalogue();
  const group = findGroup(slug);

  if (!group) {
    return (
      <p className="text-sm">
        This category is not available at the moment. Please contact us for help with these products.
      </p>
    );
  }

  if (group.products.length === 0) {
    return <p className="text-sm">No products are listed in this category yet.</p>;
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {group.products.map((product, i) => (
        <Reveal key={product.id} as="li" delay={(i % 2) * 90}>
          <article className="surface flex h-full flex-col gap-4 overflow-hidden rounded-[1.75rem] p-7">
            <div className="-mx-7 -mt-7 mb-2 h-44 overflow-hidden">
              <ImageSlot src={product.image} alt={product.name} icon={group.icon} className="h-44" />
            </div>
            <h2 className="text-xl">{product.name}</h2>
            <p className="text-sm">{product.description}</p>
            {(product.partNumber || product.brand || product.leadTime) && (
              <dl className="grid gap-1 text-xs">
                {product.partNumber && (
                  <div className="flex gap-2">
                    <dt className="font-semibold text-navy">Part no.</dt>
                    <dd>{product.partNumber}</dd>
                  </div>
                )}
                {product.brand && (
                  <div className="flex gap-2">
                    <dt className="font-semibold text-navy">Brand</dt>
                    <dd>{product.brand}</dd>
                  </div>
                )}
                {product.leadTime && (
                  <div className="flex gap-2">
                    <dt className="font-semibold text-navy">Lead time</dt>
                    <dd>{product.leadTime}</dd>
                  </div>
                )}
              </dl>
            )}
            <div className="mt-auto pt-3">
              <AddToCart productId={product.id} name={product.name} />
            </div>
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
