import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/Sections";
import { GroupGrid } from "@/components/products/GroupGrid";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse industrial automation, electrical, pneumatic, hydraulic, mechanical, hardware and sensor products from Proline Industrial Solutions, Pune. Add items to your cart and send an order request.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Industrial products, organised by category"
        text="Choose a category, add the components you need to your cart and send an order request. Our team confirms pricing and availability."
        to="mist"
      />

      <section className="bg-mist pb-24 sm:pb-32">
        <div className="container-x">
          <GroupGrid />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
