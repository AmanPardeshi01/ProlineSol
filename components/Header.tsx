"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { Logo } from "./Logo";
import { MenuIcon } from "./Icons";

function LanguageToggle() {
  // Placeholder: wire to next-intl / i18n routing when Marathi content is ready.
  return (
    <label className="flex items-center gap-1.5 text-xs font-semibold text-steel">
      <span aria-hidden="true">Language:</span>
      <select
        defaultValue="en"
        className="cursor-pointer rounded-full border border-gray-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-leaf"
        aria-label="Select language"
      >
        <option value="en">EN</option>
        <option value="mr">MR</option>
      </select>
    </label>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border px-4 py-2.5 backdrop-blur-xl transition-all duration-500 sm:px-6 ${
          scrolled
            ? "border-white/70 bg-white/90 shadow-float"
            : "border-white/50 bg-white/75 shadow-soft"
        }`}
      >
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-300 ${
                  active
                    ? "bg-navy text-white shadow-soft"
                    : "text-navy hover:bg-leaf-light hover:text-leaf-dark"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <LanguageToggle />
          <Link href="/contact-us#enquiry" className="btn btn-primary !py-2.5">
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white transition active:scale-95 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="drop-in mx-auto mt-2 max-w-7xl rounded-[2rem] border border-white/70 bg-white/95 p-3 shadow-float backdrop-blur-xl xl:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-2xl px-4 py-3 text-base font-semibold transition ${
                    active ? "bg-navy text-white" : "text-navy hover:bg-leaf-light"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 flex items-center justify-between gap-4 px-2 pb-1">
              <LanguageToggle />
              <Link href="/contact-us#enquiry" className="btn btn-primary">
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
