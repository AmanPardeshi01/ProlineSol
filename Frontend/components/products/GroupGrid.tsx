"use client";

import Link from "next/link";
import { useCatalogue } from "@/components/catalogue/CatalogueProvider";
import { ArrowIcon, Icon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { ImageSlot } from "@/components/products/ImageSlot";

export function GroupGrid() {
  const { groups } = useCatalogue();

  if (groups.length === 0) {
    return (
      <p className="text-sm">
        Products are being updated. Please check back shortly or contact us for help.
      </p>
    );
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group, i) => (
        <Reveal key={group.slug} as="li" delay={(i % 3) * 100}>
          <Link
            href={`/products/${group.slug}`}
            className="surface surface-hover group flex h-full flex-col gap-4 overflow-hidden rounded-[2rem] p-7"
          >
            <div className="-mx-7 -mt-7 mb-2 h-44 overflow-hidden">
              <ImageSlot
                src={group.image}
                alt={group.title}
                icon={group.icon}
                className="h-44 transition duration-700 group-hover:scale-105"
              />
            </div>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white transition duration-500 group-hover:rotate-6 group-hover:bg-leaf">
              <Icon name={group.icon} className="h-7 w-7" />
            </span>
            <h2 className="text-xl">{group.title}</h2>
            <p className="text-sm">{group.summary}</p>
            <p className="text-sm font-semibold text-navy">{group.products.length} products</p>
            <span className="mt-auto flex items-center gap-1 text-sm font-semibold text-leaf-dark">
              Browse <ArrowIcon />
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
