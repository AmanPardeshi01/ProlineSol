import type { Metadata } from "next";
import { CASE_STUDIES, type IconName } from "@/lib/data";
import { CtaBand, PageHero } from "@/components/Sections";
import { ArrowIcon, Icon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Case studies showing how Proline Industrial Solutions improves automation, maintenance and energy efficiency for Pune manufacturers.",
  alternates: { canonical: "/projects" },
};

const CATEGORY: Record<string, { icon: IconName; badge: string; blob: string }> = {
  Automation: {
    icon: "cpu",
    badge: "bg-navy text-white",
    blob: "from-navy to-navy-light",
  },
  Maintenance: {
    icon: "wrench",
    badge: "bg-steel text-white",
    blob: "from-steel to-[#7b848d]",
  },
  "Energy Saving": {
    icon: "leaf",
    badge: "bg-leaf text-white",
    blob: "from-leaf to-leaf-dark",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Projects & case studies"
        text="Real-world problems, practical solutions and measurable results."
        to="mist"
      />

      <section className="bg-mist pb-24 sm:pb-32">
        <div className="container-x space-y-10">
          <p className="max-w-2xl rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-3.5 text-sm">
            Sample case studies shown. Replace with details of your completed
            projects.
          </p>

          {CASE_STUDIES.map((c) => {
            const cat = CATEGORY[c.category];
            return (
              <Reveal key={c.title}>
                <article className="surface overflow-hidden rounded-[2.5rem] rounded-tr-[5rem]">
                  <header className="flex flex-wrap items-center gap-5 p-7 sm:p-10">
                    <span
                      className={`blob-shape flex h-16 w-16 shrink-0 items-center justify-center bg-gradient-to-br text-white shadow-soft ${cat.blob}`}
                    >
                      <Icon name={cat.icon} className="h-7 w-7" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-2xl sm:text-3xl">{c.title}</h2>
                      <p className="mt-1.5 text-sm">
                        <span className="font-semibold text-navy">Industry:</span>{" "}
                        {c.industry}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-4 py-1.5 text-sm font-semibold ${cat.badge}`}
                    >
                      {c.category}
                    </span>
                  </header>

                  <div className="grid gap-8 px-7 pb-8 sm:px-10 sm:pb-10 lg:grid-cols-2">
                    <div className="space-y-5">
                      <div className="rounded-3xl bg-mist p-6">
                        <h3 className="mb-2">Challenge</h3>
                        <p>{c.challenge}</p>
                      </div>
                      <div className="rounded-3xl bg-sky p-6">
                        <h3 className="mb-2">Solution implemented</h3>
                        <p>{c.solution}</p>
                      </div>
                    </div>

                    <div className="rounded-3xl bg-leaf-light p-6">
                      <h3 className="mb-4">Results</h3>
                      <ul className="grid gap-3">
                        {c.results.map((r) => (
                          <li
                            key={r.label}
                            className="flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 shadow-soft"
                          >
                            <span className="text-sm font-semibold text-navy">
                              {r.label}
                            </span>
                            <span className="flex items-center gap-2.5 text-right">
                              {r.before !== "–" && (
                                <>
                                  <span className="text-sm text-steel-light line-through">
                                    {r.before}
                                  </span>
                                  <ArrowIcon className="h-4 w-4 text-leaf-dark" />
                                </>
                              )}
                              <span className="font-display text-xl font-bold text-leaf-dark">
                                {r.after}
                              </span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
