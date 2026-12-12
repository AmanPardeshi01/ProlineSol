import type { Metadata } from "next";
import { PageHero } from "@/components/Sections";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Your Cart",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <>
      <PageHero
        title="Your cart"
        text="Review the products you have selected, set quantities and add any make, model or rating details before you place your order request."
        to="mist"
      />
      <section className="bg-mist pb-24 sm:pb-32">
        <div className="container-x">
          <CartView />
        </div>
      </section>
    </>
  );
}
