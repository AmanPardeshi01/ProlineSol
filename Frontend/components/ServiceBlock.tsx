import Link from "next/link";
import type { Service } from "@/lib/data";
import { ArrowIcon, CheckIcon, Icon } from "./Icons";
import { Gear } from "./Gear";

export function ServiceBlock({
  service,
  index,
  link = true,
}: {
  service: Service;
  index: number;
  link?: boolean;
}) {
  const reverse = index % 2 === 1;

  return (
    <article
      id={service.slug}
      className="surface relative scroll-mt-28 overflow-hidden rounded-[2.25rem] p-7 sm:p-11"
    >
      <Gear
        teeth={18}
        className="animate-gear pointer-events-none absolute -right-16 -top-16 w-56 text-navy/[0.04]"
      />
      <div className="relative grid items-start gap-10 lg:grid-cols-5">
        <div className={`lg:col-span-2 ${reverse ? "lg:order-2" : ""}`}>
          <span className="blob-shape flex h-16 w-16 items-center justify-center bg-gradient-to-br from-navy to-navy-light text-white shadow-soft">
            <Icon name={service.icon} className="h-7 w-7" />
          </span>
          <h2 className="mt-6 text-2xl sm:text-3xl">{service.title}</h2>
          <p className="mt-4">{service.intro}</p>
          {link && (
            <Link href={`/${service.slug}`} className="btn btn-outline mt-7">
              View details <ArrowIcon />
            </Link>
          )}
        </div>
        <div className={`lg:col-span-3 ${reverse ? "lg:order-1" : ""}`}>
          <h3 className="mb-4">What&apos;s included</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-mist px-4 py-3.5 transition duration-300 hover:bg-leaf-light"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
