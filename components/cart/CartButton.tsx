"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

/** Navbar cart icon with a count badge. Replaces the former language selector. */
export function CartButton() {
  const { count } = useCart();
  const label = `Cart, ${count} ${count === 1 ? "product" : "products"}`;

  return (
    <Link
      href="/cart"
      aria-label={label}
      className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-leaf-light text-navy transition hover:bg-leaf hover:text-white"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
      </svg>
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-navy px-1 text-[11px] font-bold text-white"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
