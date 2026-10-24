import Link from "next/link";
import { SITE } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon } from "./Icons";
import { Gear } from "./Gear";
import { Reveal } from "./Reveal";
import { Wave } from "./Wave";

/** Inner-page hero: gradient, drifting blobs, slow gears and a curved bottom edge. */
export function PageHero({
  title,
  text,
  to = "white",
}: {
  title: string;
  text?: string;
  to?: "white" | "mist";
}) {
  return (
    <section className="hero-bg on-dark relative overflow-hidden pb-32 pt-36 sm:pb-40 sm:pt-44">
      <div className="dots pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="animate-morph pointer-events-none absolute -left-24 top-24 h-72 w-72 bg-leaf/25 blur-2xl"
      />
      <Gear
        teeth={22}
        className="animate-gear pointer-events-none absolute -right-20 top-16 w-[26rem] text-white/[0.07]"
      />
      <Gear
        teeth={12}
        className="animate-gear-rev pointer-events-none absolute right-52 top-48 hidden w-44 text-leaf/50 md:block"
      />
      <div className="container-x relative">
        <h1 className="rise max-w-3xl" style={{ animationDelay: "120ms" }}>
          {title}
        </h1>
        {text && (
          <p
            className="rise mt-6 max-w-xl text-lg"
            style={{ animationDelay: "300ms" }}
          >
            {text}
          </p>
        )}
      </div>
      <Wave to={to} />
    </section>
  );
}

export function SectionHeading({
  title,
  text,
  center = false,
}: {
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={`mb-12 max-w-2xl sm:mb-14 ${center ? "mx-auto text-center" : ""}`}>
      <h2>{title}</h2>
      {text && <p className="mt-4 text-lg">{text}</p>}
    </Reveal>
  );
}

/** Closing call-to-action: a big rounded gradient panel. */
export function CtaBand({
  title = "Let’s Make Your Industry Smarter and More Efficient.",
  text = "Contact us today.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="section-pad">
      <div className="container-x">
        <Reveal direction="zoom">
          <div className="hero-bg on-dark relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center shadow-float sm:rounded-[3.5rem] sm:px-16 sm:py-20">
            <div className="dots pointer-events-none absolute inset-0" aria-hidden="true" />
            <Gear
              teeth={20}
              className="animate-gear pointer-events-none absolute -left-16 -top-16 w-64 text-white/[0.07]"
            />
            <Gear
              teeth={14}
              className="animate-gear-rev pointer-events-none absolute -bottom-12 -right-10 w-56 text-leaf/40"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl">{title}</h2>
              <p className="mx-auto mt-5 max-w-md text-lg">{text}</p>
              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/contact-us#enquiry" className="btn btn-green">
                  Get a Quote <ArrowIcon />
                </Link>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-light"
                >
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
