"use client";

import { useEffect, useState } from "react";
import { useCart, clampQty } from "./CartProvider";

export function AddToCart({ productId, name }: { productId: string; name: string }) {
  const { add } = useCart();
  const [qty, setQty] = useState("1");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 2500);
    return () => window.clearTimeout(t);
  }, [added]);

  function onAdd() {
    add(productId, clampQty(Number(qty)));
    setQty("1");
    setAdded(true);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <label htmlFor={`qty-${productId}`} className="sr-only">
        Quantity of {name}
      </label>
      <input
        id={`qty-${productId}`}
        type="number"
        inputMode="numeric"
        min={1}
        max={999}
        value={qty}
        onChange={(e) => setQty(e.target.value)}
        className="input !w-24 !py-2.5"
      />
      <button type="button" onClick={onAdd} className="btn btn-primary !py-2.5">
        Add to cart
      </button>
      <span role="status" aria-live="polite" className="text-sm font-semibold text-leaf-dark">
        {added ? "Added to cart" : ""}
      </span>
    </div>
  );
}
