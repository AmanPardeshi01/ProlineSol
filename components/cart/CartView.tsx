"use client";

import Link from "next/link";
import { useCatalogue } from "@/components/catalogue/CatalogueProvider";
import { ArrowIcon } from "../Icons";
import { ImageSlot } from "../products/ImageSlot";
import { MAX_NOTE, useCart } from "./CartProvider";

export function CartView() {
  const { lines, ready, setQty, setNote, remove, clear } = useCart();
  const { findProduct } = useCatalogue();

  if (!ready) {
    return <p className="text-sm">Loading your cart...</p>;
  }

  if (lines.length === 0) {
    return (
      <div className="surface mx-auto max-w-xl rounded-[2.5rem] p-10 text-center">
        <h2 className="text-2xl sm:text-3xl">Your cart is empty</h2>
        <p className="mt-4">Browse the product catalogue and add the items you need.</p>
        <Link href="/products" className="btn btn-primary mt-8">
          Browse products <ArrowIcon />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <ul className="space-y-5 lg:col-span-2">
        {lines.map((line) => {
          const found = findProduct(line.productId);
          if (!found) {
            return (
              <li key={line.productId} className="surface flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] p-6 sm:p-7">
                <div>
                  <p className="font-semibold text-navy">This product is no longer available</p>
                  <p className="mt-1 text-sm">Remove it to continue with your order request.</p>
                </div>
                <button
                  type="button"
                  onClick={() => remove(line.productId)}
                  className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-navy transition hover:border-red-400 hover:text-red-700"
                >
                  Remove
                </button>
              </li>
            );
          }
          const { product, group } = found;
          const noteId = `note-${line.productId}`;
          const qtyId = `cart-qty-${line.productId}`;
          return (
            <li key={line.productId} className="surface rounded-[1.75rem] p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                    <ImageSlot src={product.image} alt={product.name} icon={group.icon} className="h-20" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-leaf-dark">{group.title}</p>
                    <h2 className="mt-1 text-xl">{product.name}</h2>
                    <p className="mt-2 text-sm">{product.description}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => remove(line.productId)}
                  className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-navy transition hover:border-red-400 hover:text-red-700"
                >
                  Remove
                </button>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-[8rem_1fr]">
                <div>
                  <label htmlFor={qtyId} className="label">
                    Quantity
                  </label>
                  <input
                    id={qtyId}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={999}
                    value={line.qty}
                    onChange={(e) => setQty(line.productId, Number(e.target.value))}
                    className="input"
                  />
                </div>
                <div>
                  <label htmlFor={noteId} className="label">
                    Make, model or rating (optional)
                  </label>
                  <textarea
                    id={noteId}
                    rows={2}
                    maxLength={MAX_NOTE}
                    value={line.note}
                    onChange={(e) => setNote(line.productId, e.target.value)}
                    className="input resize-y"
                    placeholder="e.g. 3-phase, 7.5 kW, make or part number if known"
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <aside className="surface h-fit rounded-[2rem] p-7 lg:sticky lg:top-32">
        <h2 className="text-xl">Order summary</h2>
        <p className="mt-3 text-sm">
          {lines.length} {lines.length === 1 ? "product" : "products"} selected. Prices are
          confirmed by our team on your order request.
        </p>
        <div className="mt-7 flex flex-col gap-3">
          <Link href="/order" className="btn btn-primary w-full">
            Place order request <ArrowIcon />
          </Link>
          <Link href="/products" className="btn btn-outline w-full">
            Continue browsing
          </Link>
          <button
            type="button"
            onClick={clear}
            className="mt-2 text-sm font-semibold text-steel underline-offset-4 hover:text-navy hover:underline"
          >
            Clear cart
          </button>
        </div>
      </aside>
    </div>
  );
}
