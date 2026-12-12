import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import type { IconName } from "@/lib/data";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero } from "@/components/Sections";
import { Icon, WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Proline Industrial Solutions at Ranjangaon MIDC, Pune. Call, WhatsApp or send an enquiry for automation, maintenance and energy-saving solutions.",
  alternates: { canonical: "/contact-us" },
};

const MAP_SRC =
  "https://www.google.com/maps?q=Ranjangaon+MIDC,+Pune,+Maharashtra+412220&output=embed";

export default function ContactPage() {
  const details: { label: string; value: string; icon: IconName; href?: string }[] = [
    { label: "Contact person", value: SITE.contactPerson, icon: "user" },
    { label: "Location", value: SITE.address, icon: "pin" },
    { label: "Phone", value: SITE.phone, icon: "phone", href: SITE.phoneHref },
    { label: "Email", value: SITE.email, icon: "mail", href: `mailto:${SITE.email}` },
    { label: "Website", value: SITE.website, icon: "globe" },
  ];

  return (
    <>
      <PageHero
        title="Let’s talk about your plant"
        text="Call, WhatsApp or send an enquiry. We usually respond within one business day."
      />

      <section className="section-pad pt-4">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Reveal direction="left">
              <h2 className="text-2xl sm:text-3xl">Contact details</h2>
            </Reveal>
            <ul className="mt-6 space-y-3">
              {details.map((d, i) => (
                <Reveal key={d.label} as="li" delay={i * 80} direction="left">
                  <div className="surface surface-hover flex items-center gap-4 rounded-full p-3 pr-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy to-navy-light text-white">
                      <Icon name={d.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-leaf-dark">
                        {d.label}
                      </span>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="block break-words font-semibold text-navy hover:text-leaf-dark"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <span className="block break-words font-semibold text-navy">
                          {d.value}
                        </span>
                      )}
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-green mt-8"
            >
              <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
            </a>
          </div>

          <Reveal direction="right" className="lg:col-span-3">
            <div
              id="enquiry"
              className="surface scroll-mt-28 rounded-[2.5rem] rounded-tr-[4.5rem] p-7 sm:p-10"
            >
              <h2 className="text-2xl sm:text-3xl">Send an enquiry</h2>
              <p className="mb-7 mt-2 text-sm">
                Share your machine details and requirement. Fields marked * are
                required.
              </p>
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="panel bg-mist pb-24 pt-16 sm:pb-28" aria-label="Map">
        <div className="container-x">
          <Reveal>
            <h2 className="mb-7 text-2xl sm:text-3xl">Find us</h2>
            {/* Placeholder embed for Ranjangaon MIDC – replace with the exact business pin. */}
            <div className="overflow-hidden rounded-[2.5rem] rounded-bl-[5rem] shadow-float">
              <iframe
                title="Map showing Ranjangaon MIDC, Pune"
                src={MAP_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[26rem] w-full border-0"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
