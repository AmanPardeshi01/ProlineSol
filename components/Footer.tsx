import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { Logo } from "./Logo";
import { Gear } from "./Gear";
import { Icon, SocialIcon } from "./Icons";

const SOCIAL = ["linkedin", "facebook", "youtube", "instagram"] as const;

export function Footer() {
  return (
    <footer className="on-dark relative bg-gradient-to-b from-navy-dark to-[#071b33]">
      {/* curved top edge that sits over the previous section */}
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 bottom-full h-[40px] w-full text-navy-dark sm:h-[60px]"
        style={{ marginBottom: -1 }}
      >
        <path d="M0 60V30C240-6 480-8 720 24s480 34 720 2V60z" fill="currentColor" />
      </svg>

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Gear
          teeth={20}
          className="animate-gear absolute -bottom-24 -right-20 w-96 text-white/[0.04]"
        />
      </div>

      <div className="container-x relative grid gap-12 pb-14 pt-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Reliable industrial automation, engineering, maintenance and
            energy-saving solutions for manufacturing industries in Pune, PCMC
            and nearby MIDC areas.
          </p>
          <ul className="mt-6 flex gap-2.5" aria-label="Social media">
            {SOCIAL.map((s) => (
              <li key={s}>
                <a
                  href="#"
                  aria-label={s}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition duration-300 hover:-translate-y-1 hover:bg-leaf"
                >
                  <SocialIcon name={s} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-base">Quick links</h2>
          <ul className="space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="inline-block transition duration-300 hover:translate-x-1 hover:text-leaf"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-base">Contact</h2>
          <address className="space-y-3 text-sm not-italic">
            <p className="flex gap-3">
              <Icon name="user" className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
              <span className="font-semibold text-white">{SITE.contactPerson}</span>
            </p>
            <p className="flex gap-3">
              <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
              {SITE.address}
            </p>
            <p className="flex gap-3">
              <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
              <a href={SITE.phoneHref} className="hover:text-leaf">
                {SITE.phone}
              </a>
            </p>
            <p className="flex gap-3">
              <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-leaf">
                {SITE.email}
              </a>
            </p>
            <p className="flex gap-3">
              <Icon name="globe" className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
              {SITE.website}
            </p>
          </address>
        </div>

        <div>
          <h2 className="mb-5 text-base">Working hours</h2>
          <ul className="space-y-4 text-sm">
            {SITE.hours.map((h) => (
              <li key={h.days} className="flex gap-3">
                <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <span>
                  <span className="block font-semibold text-white">{h.days}</span>
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10 py-5 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
