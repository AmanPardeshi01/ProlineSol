import type { Metadata } from "next";
import { CtaBand } from "@/components/Sections";
import { CategoryView } from "@/components/products/CategoryView";
import { PRODUCT_GROUPS, SHELL_CATEGORY, findGroup } from "@/lib/products";

/**
 * Categories listed at build time get a static page. Any other slug, such as a
 * category added in the admin later, is rendered on request in `next dev`, and
 * served by the shell page on Hostinger (see public/.htaccess). The page reads
 * the category from the live catalogue, so it works without a rebuild.
 */
export const dynamicParams = true;

export function generateStaticParams() {
  return [
    ...PRODUCT_GROUPS.map((g) => ({ category: g.slug })),
    { category: SHELL_CATEGORY },
  ];
}

export function generateMetadata({
  params,
}: {
  params: { category: string };
}): Metadata {
  const group = findGroup(params.category);
  if (!group) return { title: "Product category" };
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
  return (
    <>
      <CategoryView slug={params.category} />
      <CtaBand />
    </>
  );
}
