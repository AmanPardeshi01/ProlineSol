import type { Metadata } from "next";
import { AMC_FEATURES, AMC_PLANS } from "@/lib/data";
import { CheckIcon, Icon } from "@/components/Icons";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero, SectionHeading } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "AMC & Technical Support",
  description:
    "Customised Annual Maintenance Contracts for industrial plants: scheduled inspections, preventive maintenance, breakdown assistance and reporting in Pune.",
  alternates: { canonical: "/amc-support" },
};

const FEATURE_SHAPES = [
  "rounded-[2rem] rounded-tr-[3.5rem]",
  "rounded-[2rem] rounded-bl-[3.5rem]",
  "rounded-[2rem] rounded-br-[3.5rem]",
  "rounded-[2rem] rounded-tl-[3.5rem]",
];

export default function AmcPage() {
  return (
    <>
      <PageHero
        title="Annual Maintenance Contracts built around your plant"
        text="Every facility is different. We tailor AMC packages to your machines, your production schedule and your budget."
      />

      <section className="section-pad pt-4">
        <div className="container-x">
          <SectionHeading
            title="What every AMC includes"
            text="A proactive maintenance partnership that reduces surprises and keeps production on schedule."
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AMC_FEATURES.map((f, i) => (
              <Reveal key={f.title} as="li" delay={i * 100}>
                <div
                  className={`surface surface-hover h-full p-7 ${FEATURE_SHAPES[i % 4]}`}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy to-navy-light text-white shadow-soft">
                    <Icon name={f.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5">{f.title}</h3>
                  <p className="mt-3 text-sm">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel section-pad bg-mist">
        <div className="container-x">
          <SectionHeading
            title="Flexible AMC packages"
            text="Indicative structures. Scope and pricing are customised after a free plant walk-through."
            center
          />
          <ul className="grid items-center gap-6 lg:grid-cols-3">
            {AMC_PLANS.map((p, i) => (
              <Reveal key={p.name} as="li" delay={i * 120} direction="zoom">
                {p.featured ? (
                  <div className="on-dark hero-bg relative overflow-hidden rounded-[2.5rem] p-9 shadow-float lg:-my-4 lg:py-14">
                    <span className="rounded-full bg-leaf px-3.5 py-1 text-xs font-semibold text-white">
                      Most popular
                    </span>
                    <h3 className="mt-5 text-2xl">{p.name}</h3>
                    <p className="mt-2 text-sm">{p.text}</p>
                    <ul className="mt-6 space-y-3">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-sm text-white">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf">
                            <CheckIcon className="h-3 w-3" />
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="surface surface-hover rounded-[2.5rem] p-9">
                    <h3 className="text-2xl">{p.name}</h3>
                    <p className="mt-2 text-sm">{p.text}</p>
                    <ul className="mt-6 space-y-3">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-sm">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf-light text-leaf-dark">
                            <CheckIcon className="h-3 w-3" />
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="amc-enquiry" className="section-pad scroll-mt-20">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <Reveal direction="left" className="lg:col-span-2">
            <h2>Enquire about AMC</h2>
            <p className="mt-4 max-w-md text-lg">
              Tell us about your plant and equipment. We will contact you to
              arrange a walk-through and prepare a customised proposal.
            </p>
          </Reveal>
          <Reveal direction="right" className="lg:col-span-3">
            <div className="surface rounded-[2.5rem] rounded-tr-[4.5rem] p-7 sm:p-10">
              <EnquiryForm variant="amc" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
