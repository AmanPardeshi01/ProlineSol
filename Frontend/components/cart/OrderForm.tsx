"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useCatalogue } from "@/components/catalogue/CatalogueProvider";
import { apiUrl } from "@/lib/api";
import { ArrowIcon, CheckIcon } from "../Icons";
import { useCart } from "./CartProvider";

type Status = "idle" | "sending" | "error";

const UNAVAILABLE_MESSAGE =
  "Some products in your cart are no longer available. Remove them from your cart to continue.";

export function OrderForm() {
  const { lines, ready, clear } = useCart();
  const { findProduct } = useCatalogue();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState<string | null>(null);
  const unavailableCount = lines.filter((l) => !findProduct(l.productId)).length;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (unavailableCount > 0) {
      setStatus("error");
      setMessage(UNAVAILABLE_MESSAGE);
      return;
    }
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "");

    const payload = {
      name: text("name"),
      company: text("company"),
      phone: text("phone"),
      email: text("email"),
      gstin: text("gstin"),
      address: text("address"),
      city: text("city"),
      pincode: text("pincode"),
      requiredBy: text("requiredBy"),
      notes: text("notes"),
      consent: data.get("consent") === "on",
      website: text("website"), // honeypot
      items: lines.map((l) => ({ productId: l.productId, qty: l.qty, note: l.note })),
    };

    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch(apiUrl("api/order.php"), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => null)) as
        | { ok?: boolean; reference?: string; error?: string }
        | null;
      if (!res.ok || !json?.ok || !json.reference) {
        throw new Error(
          json?.error ?? "We could not send your order right now. Please use WhatsApp or call us.",
        );
      }
      setReference(json.reference);
      setStatus("idle");
      clear();
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "We could not send your order right now. Please use WhatsApp or call us.",
      );
    }
  }

  if (reference) {
    return (
      <div className="surface mx-auto max-w-2xl rounded-[2.5rem] p-10 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-leaf text-white">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h2 className="mt-6 text-2xl sm:text-3xl">Order request received</h2>
        <p className="mt-4">
          Your reference number is <span className="font-semibold text-navy">{reference}</span>. Our team
          will contact you to confirm prices, availability and delivery. No payment is taken on
          this form.
        </p>
        <Link href="/products" className="btn btn-primary mt-8">
          Continue browsing <ArrowIcon />
        </Link>
      </div>
    );
  }

  if (!ready) {
    return <p className="text-sm">Loading your cart...</p>;
  }

  if (lines.length === 0) {
    return (
      <div className="surface mx-auto max-w-xl rounded-[2.5rem] p-10 text-center">
        <h2 className="text-2xl sm:text-3xl">Your cart is empty</h2>
        <p className="mt-4">Add products to your cart before placing an order request.</p>
        <Link href="/products" className="btn btn-primary mt-8">
          Browse products <ArrowIcon />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <aside className="surface h-fit rounded-[2rem] p-7 lg:col-span-2">
        <h2 className="text-xl">Products in this request</h2>
        <ul className="mt-5 space-y-4">
          {lines.map((line) => {
            const found = findProduct(line.productId);
            if (!found) return null;
            return (
              <li key={line.productId} className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy">{found.product.name}</p>
                  {line.note && <p className="mt-1 text-xs">{line.note}</p>}
                </div>
                <span className="shrink-0 text-sm font-semibold text-navy">× {line.qty}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-xs">
          Prices are not charged online. Our team confirms pricing, availability and lead time
          before any order is accepted.
        </p>
        <Link href="/cart" className="mt-5 inline-block text-sm font-semibold text-leaf-dark hover:underline">
          Edit cart
        </Link>
      </aside>

      <form onSubmit={onSubmit} className="surface space-y-5 rounded-[2rem] p-7 sm:p-9 lg:col-span-3">
        {/* Honeypot for basic spam protection */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="order-name" name="name" label="Full name *" autoComplete="name" required />
          <Field id="order-company" name="company" label="Company name *" autoComplete="organization" required />
          <Field id="order-phone" name="phone" label="Contact number *" type="tel" autoComplete="tel" required pattern="[0-9+()\-\s]{8,16}" placeholder="+91 ..." />
          <Field id="order-email" name="email" label="Email *" type="email" autoComplete="email" required placeholder="you@company.com" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="order-gstin" name="gstin" label="GSTIN (optional)" placeholder="15-character GSTIN" maxLength={15} />
          <Field id="order-required" name="requiredBy" label="Required by (optional)" type="date" />
        </div>

        <div>
          <label htmlFor="order-address" className="label">Delivery address *</label>
          <textarea id="order-address" name="address" required rows={3} maxLength={300} autoComplete="street-address" className="input resize-y" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="order-city" name="city" label="City *" autoComplete="address-level2" required />
          <Field id="order-pincode" name="pincode" label="PIN code *" inputMode="numeric" autoComplete="postal-code" required pattern="[0-9]{6}" maxLength={6} placeholder="6 digits" />
        </div>

        <div>
          <label htmlFor="order-notes" className="label">Additional notes (optional)</label>
          <textarea id="order-notes" name="notes" rows={3} maxLength={1000} className="input resize-y" placeholder="Delivery instructions, preferred brand, or other requirements" />
        </div>

        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-navy" />
          <span>
            I agree that Proline Industrial Solutions may contact me by phone, WhatsApp or email
            about this order request. *
          </span>
        </label>

        {unavailableCount > 0 && (
          <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {UNAVAILABLE_MESSAGE}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending" || unavailableCount > 0}
          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? "Sending..." : "Place order request"}
          {status !== "sending" && <ArrowIcon />}
        </button>

        <div role="status" aria-live="polite">
          {message && (
            <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
              {message}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({
  id,
  name,
  label,
  ...rest
}: {
  id: string;
  name: string;
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <input id={id} name={name} className="input" {...rest} />
    </div>
  );
}
