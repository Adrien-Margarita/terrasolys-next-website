import type { Metadata } from "next";
import Link from "next/link";
import { services } from "./data";

export const metadata: Metadata = {
  title: "Services photovoltaïques agricoles",
  description:
    "Découvrez les solutions Enervia pour les bâtiments agricoles photovoltaïques, la rénovation de toiture, les ombrières et les panneaux solaires au sol.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-cyprus px-[19px] py-[128px] text-white md:px-[64px]">
      <section className="mx-auto w-[1524px] max-w-full">
        <p className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62">
          Services Enervia
        </p>
        <h1 className="max-w-[1000px] text-[clamp(44px,6vw,112px)] font-semibold leading-[0.96] tracking-[-0.04em]">
          Solutions photovoltaïques pour le monde agricole
        </h1>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group rounded-[28px] border border-white/14 bg-white/10 p-6 transition hover:bg-white/16 md:p-8"
            >
              <p className="mb-5 text-[14px] font-semibold uppercase tracking-[0.16em] text-primary">
                {service.label}
              </p>
              <h2 className="max-w-[560px] text-[clamp(28px,3vw,48px)] font-semibold leading-[1.02] tracking-[-0.04em]">
                {service.title}
              </h2>
              <p className="mt-5 text-[17px] leading-[1.5] text-white/70">
                {service.description}
              </p>
              <span className="mt-8 inline-flex rounded-full bg-primary px-5 py-3 text-[15px] font-semibold text-white">
                En savoir plus
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
