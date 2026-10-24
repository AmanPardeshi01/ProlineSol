import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/lib/data";
import { ServiceBlock } from "@/components/ServiceBlock";
import { CtaBand, PageHero } from "@/components/Sections";
import { ArrowIcon, Icon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

/**
 * Clean-URL service pages: /industrial-automation, /energy-saving-solutions, etc.
 * Only slugs defined in SERVICES are generated; everything else 404s.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { service: string };
}): Metadata {
  const s = SERVICES.find((x) => x.slug === params.service);
  if (!s) return {};
  return {
    title: s.title,
    description: `${s.short} Serving Pune, PCMC and nearby MIDC industrial areas.`,
    alternates: { canonical: `/${s.slug}` },
  };
}

export default function ServicePage({ params }: { params: { service: string } }) {
  const index = SERVICES.findIndex((x) => x.slug === params.service);
  if (index === -1) notFound();
  const service = SERVICES[index];
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero title={service.title} text={service.short} to="mist" />

      <section className="bg-mist pb-20 sm:pb-28">
        <div className="container-x">
          <Reveal>
            <ServiceBlock service={service} index={index} link={false} />
          </Reveal>

          <h2 className="mb-6 mt-16 text-2xl sm:text-3xl">Other services</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s, i) => (
              <Reveal key={s.slug} as="li" delay={i * 90}>
                <Link
                  href={`/${s.slug}`}
                  className="surface surface-hover group flex h-full flex-col gap-4 rounded-[1.75rem] p-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white transition duration-500 group-hover:rotate-6 group-hover:bg-leaf">
                    <Icon name={s.icon} />
                  </span>
                  <span className="font-display font-semibold text-navy">{s.title}</span>
                  <span className="mt-auto flex items-center gap-1 text-sm font-semibold text-leaf-dark">
                    View <ArrowIcon />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
