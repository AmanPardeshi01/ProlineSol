import type { Metadata } from "next";
import { SERVICES } from "@/lib/data";
import { ServiceBlock } from "@/components/ServiceBlock";
import { CtaBand, PageHero } from "@/components/Sections";
import { Icon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "PLC, HMI, VFD & servo automation, industrial maintenance, control panel solutions, energy saving and low-cost automation for Pune manufacturers.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Industrial solutions that keep you running"
        text="Automation, maintenance, engineering and energy-saving services delivered with a practical, safety-first approach."
        to="mist"
      />

      <section className="bg-mist pb-24 sm:pb-32">
        <div className="container-x">
          <nav aria-label="Jump to a service" className="-mt-4 mb-10 flex flex-wrap gap-3">
            {SERVICES.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-soft transition duration-300 hover:-translate-y-1 hover:bg-navy hover:text-white"
              >
                <Icon name={s.icon} className="h-4 w-4" />
                {s.title}
              </a>
            ))}
          </nav>
          <div className="space-y-8">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug}>
                <ServiceBlock service={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
