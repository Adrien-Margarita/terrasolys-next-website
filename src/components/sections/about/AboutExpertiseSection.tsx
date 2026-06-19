import Image from "next/image";
import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole-photovoltaique.webp";
import { expertiseCards } from "./aboutData";

export default function AboutExpertiseSection() {
  return (
    <section
      data-about-pin-section
      className="flex min-h-[100svh] items-center bg-cyprus px-[19px] py-[92px] text-white md:px-[64px] md:py-[96px] xl:py-10"
    >
      <div className="mx-auto grid w-[1524px] max-w-full gap-10 lg:grid-cols-[minmax(420px,0.52fr)_minmax(0,0.9fr)] lg:items-center">
        <div data-about-reveal className="relative min-h-[520px] overflow-hidden rounded-[8px] xl:min-h-[380px]">
          <Image
            src={batimentAgricolePhotovoltaique}
            alt="Bâtiment photovoltaïque qualifié par Enervia"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cyprus/80 via-cyprus/16 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-7">
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">
              Solutions professionnelles
            </p>
              <p className="mt-4 max-w-[520px] text-[clamp(27px,2.6vw,42px)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Des solutions solaires pensées pour les usages réels du site.
            </p>
          </div>
        </div>

        <div>
          <div data-about-reveal>
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">
              Expertise
            </p>
              <h2 className="max-w-[900px] text-[clamp(32px,3.7vw,56px)] font-semibold leading-[1.02] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
              Une expertise dédiée aux projets photovoltaïques utiles et exploitables.
            </h2>
          </div>
            <div data-about-stagger className="mt-10 grid gap-4 md:grid-cols-2 xl:mt-7 xl:gap-3">
            {expertiseCards.map((card, index) => (
              <article
                key={card.title}
                className="rounded-[8px] border border-white/12 bg-white/8 p-5 backdrop-blur-md xl:p-3.5"
              >
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                  <h3 className="mt-5 text-[25px] font-semibold leading-[1.08] tracking-[-0.035em] xl:mt-3 xl:text-[20px]">
                  {card.title}
                </h3>
                  <p className="mt-4 text-[15px] leading-[1.5] text-white/60 xl:mt-3 xl:text-[13px] xl:leading-[1.35]">
                  {card.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
