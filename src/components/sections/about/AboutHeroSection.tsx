import Image from "next/image";
import Link from "next/link";
import champsSolaires from "@/app/images/champs-solaires.webp";
import { heroMetrics } from "./aboutData";

export default function AboutHeroSection() {
  return (
    <section
      data-about-hero
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-cyprus px-[19px] pb-10 pt-[118px] text-white md:px-[64px] md:pt-[130px]"
    >
      <Image
        data-about-hero-image
        src={champsSolaires}
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-30 size-full object-cover opacity-80 will-change-transform"
      />
      <div className="absolute inset-0 -z-20 bg-cyprus/28" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-cyprus/45 via-cyprus/30 to-cyprus/20" />
      <div className="absolute inset-x-0 bottom-0 -z-20 h-1/2 bg-gradient-to-t from-cyprus to-transparent" />

      <div className="mx-auto grid w-[1524px] max-w-full gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,0.46fr)] lg:items-center lg:gap-14">
        <div>
          <div
            data-about-hero-badge
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/78 backdrop-blur-md"
          >
            <span className="size-2 rounded-full bg-primary shadow-[0_0_22px_rgba(113,138,214,0.8)]" />
            Solutions photovoltaïques professionnelles
          </div>
          <p
            data-about-hero-copy
            className="mb-4 inline-flex rounded-full border border-white/18 bg-white/10 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/78 backdrop-blur-md"
          >
            Bâtiment • Toiture • Ombrière • Centrale au sol
          </p>
          <h1 className="max-w-[900px] text-[clamp(35px,4.55vw,78px)] font-semibold leading-[1.02] tracking-[clamp(-0.55px,-0.04vw,-0.18px)]">
            <span data-about-title-line className="relative block overflow-hidden pb-[0.1em]">
              <span className="block">À propos d&apos;ENERVIA,</span>
            </span>
            <span data-about-title-line className="relative block overflow-hidden pb-[0.1em]">
              <span className="block">partenaire photovoltaïque</span>
            </span>
            <span data-about-title-line className="relative block overflow-hidden pb-[0.1em]">
              <span className="block text-primary">pour vos projets solaires</span>
            </span>
          </h1>
          <p
            data-about-hero-copy
            className="mt-5 max-w-[760px] text-[clamp(17px,1.2vw,22px)] leading-[1.5] text-white/74"
          >
            ENERVIA accompagne les agriculteurs, entreprises, propriétaires,
            collectivités et partenaires photovoltaïques dans la qualification,
            la structuration et la sécurisation de projets solaires.
          </p>
          <div data-about-action className="mt-7 flex flex-wrap gap-3">
            <a
              href="#methode"
              className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 py-3 text-[16px] font-semibold text-white transition hover:bg-white hover:text-cyprus"
            >
              Découvrir notre méthode
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-[16px] font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-cyprus"
            >
              Nous contacter
            </Link>
          </div>
        </div>

        <aside
          data-about-dashboard
          className="overflow-hidden rounded-[8px] border border-white/16 bg-white/10 shadow-[0_26px_90px_rgba(0,0,0,0.18)] backdrop-blur-md"
        >
          <div className="border-b border-white/12 p-5 md:p-6">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">
              Approche projet
            </p>
            <p className="mt-4 text-[clamp(24px,2.25vw,38px)] font-semibold leading-[1.05] tracking-[-0.04em]">
              Comprendre, qualifier, sécuriser, accompagner.
            </p>
          </div>
          <div data-about-stagger className="grid">
            {heroMetrics.map((metric) => (
              <div
                key={metric.value}
                className="grid grid-cols-[120px_1fr] gap-4 border-b border-white/10 p-5 last:border-b-0 md:grid-cols-[150px_1fr] md:p-6"
              >
                <p className="text-[16px] font-semibold text-white">{metric.value}</p>
                <p className="text-[15px] leading-[1.45] text-white/60">{metric.label}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
