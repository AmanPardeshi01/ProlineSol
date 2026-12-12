import type { Metadata } from "next";
import { PageHero } from "@/components/Sections";
import { OrderForm } from "@/components/cart/OrderForm";

export const metadata: Metadata = {
  title: "Place Order Request",
  robots: { index: false, follow: false },
};

export default function OrderPage() {
  return (
    <>
      <PageHero
        title="Place your order request"
        text="Share your delivery and contact details. No payment is taken online. Our team will confirm prices, availability and delivery with you."
        to="mist"
      />
      <section className="bg-mist pb-24 sm:pb-32">
        <div className="container-x">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
