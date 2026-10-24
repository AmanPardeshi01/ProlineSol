import type { Metadata } from "next";
import { VALUES } from "@/lib/data";
import { CheckIcon, Icon } from "@/components/Icons";
import { CtaBand, PageHero, SectionHeading } from "@/components/Sections";
import { Gear } from "@/components/Gear";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Sagar Raskar, founder of Proline Industrial Solutions – hands-on industrial maintenance experience combined with modern automation technology.",
  alternates: { canonical: "/about-us" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Hands-on experience. Modern automation."
        text="A trusted industrial solutions partner for manufacturing plants in Pune, PCMC and MIDC areas."
      />

      {/* Founder story */}
      <section className="section-pad pt-4">
        <div className="container-x grid items-center gap-14 lg:grid-cols-5">
          <Reveal direction="left" className="lg:col-span-3">
            <h2>Built on the shop floor</h2>
            <div className="mt-6 max-w-2xl space-y-4 text-lg">
              <p>
                Proline Industrial Solutions was founded by{" "}
                <strong className="text-navy">Sagar Raskar</strong>, an engineer
                whose career has been built on hands-on industrial maintenance.
                Years of diagnosing real breakdowns on real machines taught what
                manufacturers value most: solutions that are practical, safe and
                quick to put into production.
              </p>
              <p>
                Today that experience is combined with modern automation
                technologies, including PLC, HMI, VFD and servo systems, to help
                plants improve machine performance, cut downtime and save
                energy.
              </p>
              <p>
                With more than 30 years of expertise behind every solution, we
                focus on building long-term relationships with the facilities we
                serve.
              </p>
            </div>
          </Reveal>

          <Reveal direction="zoom" className="lg:col-span-2">
            <div className="relative mx-auto max-w-sm">
              <div className="animate-morph absolute -inset-4 bg-gradient-to-br from-leaf/40 to-navy/20 blur-xl" />
              <div className="surface relative overflow-hidden rounded-[2.5rem] rounded-tr-[5rem] p-8 text-center">
                <Gear
                  teeth={16}
                  className="animate-gear pointer-events-none absolute -bottom-14 -left-14 w-48 text-navy/[0.05]"
                />
                <div className="blob-shape relative mx-auto flex h-32 w-32 items-center justify-center bg-gradient-to-br from-navy to-navy-light font-display text-4xl font-bold text-white shadow-float">
                  SR
                </div>
                <h3 className="relative mt-6 text-xl">Sagar Raskar</h3>
                <p className="relative mt-1 text-sm font-semibold text-leaf-dark">
                  Founder, Proline Industrial Solutions
                </p>
                <p className="relative mt-4 text-sm">
                  30+ years of industrial maintenance and automation experience.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="panel section-pad bg-mist">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal direction="left">
            <div className="on-dark relative h-full overflow-hidden rounded-[2.5rem] rounded-br-[5rem] bg-gradient-to-br from-navy-dark via-navy to-navy-light p-9 sm:p-11">
              <Gear
                teeth={18}
                className="animate-gear pointer-events-none absolute -right-14 -top-14 w-52 text-white/10"
              />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
                <Icon name="search" className="h-7 w-7" />
              </span>
              <h2 className="relative mt-6 text-3xl">Our vision</h2>
              <p className="relative mt-4 text-lg">
                To be a trusted industrial solutions partner, driving industrial
                growth through innovative, reliable and sustainable engineering
                solutions.
              </p>
            </div>
          </Reveal>
          <Reveal direction="right" delay={120}>
            <div className="relative h-full overflow-hidden rounded-[2.5rem] rounded-tl-[5rem] bg-leaf-light p-9 sm:p-11">
              <Gear
                teeth={14}
                className="animate-gear-rev pointer-events-none absolute -bottom-14 -right-12 w-48 text-leaf/20"
              />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-leaf text-white">
                <Icon name="shield" className="h-7 w-7" />
              </span>
              <h2 className="relative mt-6 text-3xl">Our mission</h2>
              <p className="relative mt-4 text-lg">
                To deliver smart, safe, sustainable and cost-effective industrial
                solutions while building long-term customer relationships.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading title="What we stand for" center />
          <ul className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v} as="li" delay={(i % 3) * 100} direction="zoom">
                <div className="surface surface-hover flex items-center gap-4 rounded-full p-4 pr-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-leaf to-leaf-dark text-white">
                    <CheckIcon className="h-5 w-5" />
                  </span>
                  <span className="font-display font-semibold text-navy">{v}</span>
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
