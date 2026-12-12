import type { Metadata } from "next";
import { INDUSTRIES } from "@/lib/data";
import { CtaBand, PageHero } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Automation and maintenance support for automotive, plastics, sheet metal, packaging, equipment manufacturing and electronics industries in Pune and PCMC.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Supporting Manufacturing Facilities with Reliable Solutions."
        text="From auto component plants to packaging lines, we understand the demands of each sector."
        to="mist"
      />

      <section className="bg-mist pb-24 sm:pb-32">
        <div className="container-x">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <Reveal
                key={ind.title}
                as="li"
                delay={(i % 3) * 110}
                direction="zoom"
                className={i === 0 ? "lg:col-span-2" : ""}
              >
                <div
                  className={`group on-dark relative h-80 overflow-hidden bg-gradient-to-br from-navy to-navy-light shadow-soft transition duration-500 hover:shadow-float ${
                    i % 2 === 0
                      ? "rounded-[2.5rem] rounded-tr-[4.5rem]"
                      : "rounded-[2.5rem] rounded-bl-[4.5rem]"
                  }`}
                >
                  {/* Placeholder stock photo; swap for real plant images. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ind.image}
                    alt={`${ind.title} manufacturing`}
                    loading="lazy"
                    width={800}
                    height={500}
                    className="absolute inset-0 h-full w-full object-cover transition duration-[900ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <h2 className="text-xl sm:text-2xl">{ind.title}</h2>
                    <p className="mt-2 max-h-0 overflow-hidden text-sm opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 max-md:max-h-24 max-md:opacity-100">
                      {ind.text}
                    </p>
                  </div>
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
