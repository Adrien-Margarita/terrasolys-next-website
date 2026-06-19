import Image from "next/image";
import Link from "next/link";
import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole-photovoltaique.webp";

export default function AboutFinalCtaSection() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-cyprus px-[19px] py-[112px] text-white md:px-[64px]">
      <Image
        src={batimentAgricolePhotovoltaique}
        alt=""
        fill
        sizes="100vw"
        className="absolute inset-0 size-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-cyprus/68" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyprus via-cyprus/80 to-cyprus/24" />

      <div data-about-reveal className="relative z-10 mx-auto w-[1320px] max-w-full">
        <p className="mb-6 text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">
          Échanger avec ENERVIA
        </p>
        <h2 className="max-w-[1080px] text-[clamp(40px,6.2vw,112px)] font-semibold leading-[0.98] tracking-[clamp(-0.7px,-0.045vw,-0.25px)]">
          Vous avez un bâtiment, une toiture, un parking ou un foncier à valoriser ?
        </h2>
        <p className="mt-8 max-w-[820px] text-[clamp(19px,1.4vw,26px)] leading-[1.45] text-white/72">
          ENERVIA vous aide à identifier la solution photovoltaïque adaptée,
          à qualifier le potentiel du site et à avancer avec une méthode claire,
          structurée et professionnelle.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center rounded-full bg-primary px-7 py-4 text-[17px] font-semibold text-white transition hover:bg-white hover:text-cyprus"
          >
            Contacter ENERVIA
          </Link>
          <a
            href="#methode"
            className="inline-flex min-h-12 items-center rounded-full border border-white/20 bg-white/10 px-7 py-4 text-[17px] font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-cyprus"
          >
            Voir notre méthode
          </a>
        </div>
      </div>
    </section>
  );
}
