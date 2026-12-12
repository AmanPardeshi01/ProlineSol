"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCatalogue } from "@/components/catalogue/CatalogueProvider";
import { ArrowIcon } from "@/components/Icons";
import { PageHero } from "@/components/Sections";
import { ProductList } from "@/components/products/ProductList";
import { SHELL_CATEGORY } from "@/lib/products";

/**
 * Renders one product category from the live catalogue. Categories added in the
 * admin after the last build are served by the shell page (see public/.htaccess),
 * so when the slug is the shell placeholder, the real slug is read from the address bar.
 */
export function CategoryView({ slug }: { slug: string }) {
  const { findGroup, live } = useCatalogue();
  const [current, setCurrent] = useState(slug);

  useEffect(() => {
    if (slug !== SHELL_CATEGORY) return;
    const segment = window.location.pathname.split("/").filter(Boolean).pop();
    if (segment && segment !== SHELL_CATEGORY) {
      setCurrent(decodeURIComponent(segment));
    }
  }, [slug]);

  const group = findGroup(current);
  const pending = current === SHELL_CATEGORY;
  const title = group
    ? group.title
    : pending || !live
      ? "Loading category"
      : "Category not available";

  return (
    <>
      <PageHero title={title} text={group?.summary ?? ""} to="mist" />

      <section className="bg-mist pb-24 sm:pb-32">
        <div className="container-x">
          <Link
            href="/products"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-leaf-dark"
          >
            <span aria-hidden="true" className="rotate-180">
              <ArrowIcon />
            </span>
            All product categories
          </Link>

          {group ? (
            <>
              <ProductList slug={group.slug} />
              <p className="mt-10 max-w-2xl text-sm">
                Products are listed for identification and enquiry. Make, model, rating and
                availability are confirmed by our team before any order is accepted.
              </p>
            </>
          ) : (
            <p className="text-sm">
              {pending || !live
                ? "Loading products..."
                : "This category is not available at the moment. Please contact us for help with these products."}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
