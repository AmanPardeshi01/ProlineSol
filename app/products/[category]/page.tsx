import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCT_GROUPS, findGroup } from "@/lib/products";
import { CtaBand, PageHero } from "@/components/Sections";
import { ProductList } from "@/components/products/ProductList";
import { ArrowIcon } from "@/components/Icons";

/** Only categories defined in PRODUCT_GROUPS are generated; everything else 404s. */
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_GROUPS.map((g) => ({ category: g.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { category: string };
}): Metadata {
  const group = findGroup(params.category);
  if (!group) return {};
  return {
    title: group.title,
    description: `${group.summary} Request a quote from Proline Industrial Solutions, Pune.`,
    alternates: { canonical: `/products/${group.slug}` },
  };
}

export default function ProductGroupPage({
  params,
}: {
  params: { category: string };
}) {
  const group = findGroup(params.category);
  if (!group) notFound();

  return (
    <>
      <PageHero title={group.title} text={group.summary} to="mist" />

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

          <ProductList slug={group.slug} />

          <p className="mt-10 max-w-2xl text-sm">
            Products are listed for identification and enquiry. Make, model, rating and
            availability are confirmed by our team before any order is accepted.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
