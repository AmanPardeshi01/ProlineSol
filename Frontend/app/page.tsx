import Link from "next/link";
import type { Metadata } from "next";
import { HOME_SERVICES, WHY_US } from "@/lib/data";
import { MARQUEE, STEPS } from "@/lib/content";
import { SITE } from "@/lib/site";
import { ArrowIcon, CheckIcon, Icon, WhatsAppIcon } from "@/components/Icons";
import { CtaBand, SectionHeading } from "@/components/Sections";
import { Counter } from "@/components/Counter";
import { Gear } from "@/components/Gear";
import { HeroVisual } from "@/components/HeroVisual";
import { Reveal } from "@/components/Reveal";
import { Wave } from "@/components/Wave";

export const metadata: Metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: "/" },
};

const HEADLINE = [
  "Smart Automation.",
  "Reliable Maintenance.",
  "Sustainable Growth.",
];

/** One style per bento tile, same order as HOME_SERVICES. */
const TILES = [
  {
    box: "bg-gradient-to-br from-navy-dark via-navy to-navy-light md:col-span-2 lg:row-span-2 rounded-[2.25rem] sm:rounded-[2.75rem]",
    dark: true,
    icon: "bg-white/15 text-white",
  },
  {
    box: "bg-white rounded-[1.75rem]",
    dark: false,
    icon: "bg-navy text-white",
  },
  {
    box: "bg-leaf-light rounded-[1.75rem] rounded-tr-[3.5rem]",
    dark: false,
    icon: "bg-leaf text-white",
  },
  {
    box: "bg-white md:col-span-2 rounded-[1.75rem] rounded-bl-[3.5rem]",
    dark: false,
    icon: "bg-navy text-white",
  },
  {
    box: "bg-sky lg:col-span-2 rounded-[1.75rem]",
    dark: false,
    icon: "bg-navy text-white",
  },
  {
    box: "bg-gradient-to-br from-leaf to-leaf-dark lg:col-span-2 rounded-[2.25rem] sm:rounded-[2.75rem]",
    dark: true,
    icon: "bg-white/20 text-white",
  },
];

const STATS = [
  {
    to: 30,
    suffix: "+",
    label: "Years of hands-on industrial experience",
    box: "bg-gradient-to-br from-navy to-navy-light text-white sm:col-span-2 rounded-[2rem] rounded-br-[4rem]",
    num: "text-white",
    sub: "text-white/80",
  },
  {
    to: 6,
    suffix: "",
    label: "Industry sectors supported",
    box: "bg-leaf-light rounded-[2rem] rounded-tl-[3.5rem]",
    num: "text-leaf-dark",
    sub: "text-steel",
  },
  {
    to: 5,
    suffix: "",
    label: "Service lines under one roof",
    box: "bg-sky rounded-[2rem] rounded-tr-[3.5rem]",
    num: "text-navy",
    sub: "text-steel",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------- Hero */}
      <section className="hero-bg on-dark relative overflow-hidden pb-36 pt-32 sm:pb-44 sm:pt-40">
        <div className="dots pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p
              className="rise glass inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
              style={{ animationDelay: "100ms" }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ring absolute inset-0 rounded-full bg-leaf" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-leaf" />
              </span>
              30+ Years of Expertise in Every Solution
            </p>

            <h1 className="mt-8">
              {HEADLINE.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.14em]">
                  <span
                    className="line-in block"
                    style={{ animationDelay: `${250 + i * 170}ms` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className="rise mt-7 max-w-xl text-lg"
              style={{ animationDelay: "800ms" }}
            >
              Proline Industrial Solutions provides reliable industrial
              automation, engineering, maintenance and energy-saving solutions
              to manufacturing industries.
            </p>

            <div
              className="rise mt-10 flex flex-col gap-4 sm:flex-row"
              style={{ animationDelay: "950ms" }}
            >
              <Link href="/services" className="btn btn-white">
                Explore Services <ArrowIcon />
              </Link>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-green"
              >
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
              </a>
            </div>

            <p
              className="rise mt-10 flex items-center gap-2 text-sm"
              style={{ animationDelay: "1100ms" }}
            >
              <Icon name="pin" className="h-4 w-4 text-leaf" />
              Serving Pune, PCMC and nearby MIDC industrial areas
            </p>
          </div>

          <HeroVisual />
        </div>
        <Wave to="white" />
      </section>

      {/* ------------------------------------------------------ Marquee */}
      <section aria-label="What we work on" className="pb-4 pt-2">
        <div className="marquee fade-x overflow-hidden py-4">
          <div className="marquee-track gap-4">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                className="flex shrink-0 gap-4 pr-4"
                aria-hidden={copy === 1}
              >
                {MARQUEE.map((m) => (
                  <li
                    key={m}
                    className="flex items-center gap-2.5 rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-navy shadow-soft"
                  >
                    <span className="h-2 w-2 rounded-full bg-leaf" />
                    {m}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Intro + stats */}
      <section className="section-pad">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="left">
            <h2>Machines that run better. Plants that waste less.</h2>
            <div className="mt-6 max-w-lg space-y-4 text-lg">
              <p>
                Every plant wants the same things: higher machine performance,
                less downtime and lower energy bills. We combine hands-on
                maintenance experience with modern automation to deliver them.
              </p>
              <p>
                Our solutions are practical and designed around how your shop
                floor really works, not how a brochure says it should.
              </p>
            </div>
            <Link href="/about-us" className="btn btn-outline mt-9">
              Meet Proline <ArrowIcon />
            </Link>
          </Reveal>

          <ul className="grid gap-5 sm:grid-cols-2">
            {STATS.map((s, i) => (
              <Reveal
                key={s.label}
                as="li"
                direction="zoom"
                delay={i * 120}
                className={s.box.includes("col-span-2") ? "sm:col-span-2" : ""}
              >
                <div
                  className={`${s.box} flex h-full flex-col justify-between gap-6 p-8 transition duration-500 hover:-translate-y-1.5 hover:shadow-float`}
                >
                  <p
                    className={`font-display text-6xl font-bold tracking-tight sm:text-7xl ${s.num}`}
                  >
                    <Counter to={s.to} suffix={s.suffix} />
                  </p>
                  <p className={`max-w-[16rem] font-semibold ${s.sub}`}>{s.label}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* --------------------------------------------------- Bento services */}
      <section className="panel section-pad bg-mist">
        <div className="container-x">
          <SectionHeading
            title="Everything your machines need, from one team"
            text="Automation, maintenance, engineering and energy efficiency, delivered with a safety-first approach."
          />
          <ul className="grid gap-5 md:grid-cols-2 lg:auto-rows-[minmax(13rem,auto)] lg:grid-cols-4">
            {HOME_SERVICES.map((s, i) => {
              const t = TILES[i];
              return (
                <Reveal
                  key={s.title}
                  as="li"
                  delay={(i % 3) * 110}
                  className={`${t.box.match(/(md:col-span-2|lg:col-span-2|lg:row-span-2)/g)?.join(" ") ?? ""}`}
                >
                  <Link
                    href={s.href}
                    className={`group relative flex h-full flex-col overflow-hidden p-7 shadow-soft transition duration-500 hover:-translate-y-2 hover:shadow-float sm:p-8 ${t.box} ${
                      t.dark ? "on-dark" : ""
                    }`}
                  >
                    {t.dark && (
                      <Gear
                        teeth={16}
                        className="animate-gear pointer-events-none absolute -bottom-16 -right-12 w-60 text-white/10 transition duration-700 group-hover:scale-110"
                      />
                    )}
                    <span
                      className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition duration-500 group-hover:rotate-6 group-hover:scale-110 ${t.icon}`}
                    >
                      <Icon name={s.icon} className="h-7 w-7" />
                    </span>
                    <h3 className={`relative mt-6 ${i === 0 ? "text-2xl sm:text-3xl" : ""}`}>
                      {s.title}
                    </h3>
                    <p className="relative mt-3 text-sm">{s.text}</p>
                    <span
                      className={`relative mt-auto flex h-11 w-11 items-center justify-center self-end rounded-full transition duration-500 group-hover:translate-x-1 ${
                        t.dark
                          ? "bg-white text-navy"
                          : "bg-navy text-white group-hover:bg-leaf"
                      }`}
                    >
                      <ArrowIcon />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------ Process */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading
            title="How we work with you"
            text="A simple path from the first plant visit to a machine that keeps performing."
            center
          />
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-[3px] rounded-full bg-gradient-to-r from-leaf via-navy-light to-leaf md:block"
            />
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} as="li" delay={i * 130} className="relative text-center">
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-navy to-navy-light font-display text-xl font-bold text-white shadow-float ring-8 ring-white">
                  {i + 1}
                </span>
                <h3 className="mt-6">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-[15rem] text-sm">{s.text}</p>
              </Reveal>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Why us */}
      <section className="panel on-dark hero-bg section-pad relative overflow-hidden">
        <div className="dots pointer-events-none absolute inset-0" aria-hidden="true" />
        <Gear
          teeth={24}
          className="animate-gear pointer-events-none absolute -left-32 -top-32 w-[28rem] text-white/[0.05]"
        />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-5">
          <Reveal direction="left" className="lg:col-span-2">
            <h2>Engineering you can rely on</h2>
            <p className="mt-5 max-w-md text-lg">
              Three decades of practical experience means we understand both the
              technology and the pressure of keeping production running.
            </p>
            <Link href="/about-us" className="btn btn-green mt-9">
              About Proline <ArrowIcon />
            </Link>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {WHY_US.map((w, i) => (
              <Reveal
                key={w}
                as="li"
                delay={i * 90}
                className={i % 2 === 1 ? "sm:mt-6" : ""}
              >
                <div className="glass flex h-full items-start gap-4 rounded-[1.75rem] p-5 transition duration-500 hover:-translate-y-1.5 hover:bg-white/15">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="pt-1 font-semibold text-white">{w}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
