import Image from "next/image";
import renovationToiture from "@/app/images/renovation-toiture.webp";
import { riskCards } from "./aboutData";

export default function AboutRiskSection() {
  return (
    <section
      data-about-pin-section
      className="flex min-h-[100svh] items-center px-[19px] py-[92px] md:px-[64px] md:py-[96px] xl:py-14"
    >
      <div className="mx-auto grid w-[1524px] max-w-full gap-10 lg:grid-cols-[minmax(420px,0.5fr)_minmax(0,0.9fr)] lg:items-center">
        <div data-about-reveal className="relative min-h-[540px] overflow-hidden rounded-[8px] bg-cyprus xl:min-h-[440px]">
          <Image
            src={renovationToiture}
            alt="Analyse et sélection de projets photovoltaïques"
            fill
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cyprus/82 via-cyprus/20 to-transparent" />
          <p className="absolute bottom-7 left-7 right-7 max-w-[520px] text-[clamp(26px,3vw,50px)] font-semibold leading-[1.04] tracking-[-0.04em] text-white">
            Nous privilégions la qualité des projets à la quantité.
          </p>
        </div>

        <div>
          <div data-about-reveal>
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">
              Sélection & risque
            </p>
            <h2 className="max-w-[880px] text-[clamp(34px,4.1vw,66px)] font-semibold leading-[1.02] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
              Des projets analysés avant engagement.
            </h2>
          </div>
          <div data-about-stagger className="mt-10 grid gap-3 sm:grid-cols-2">
            {riskCards.map((card) => (
              <div
                key={card}
                className="rounded-[8px] border border-cyprus/10 bg-white p-5 text-[17px] font-semibold leading-[1.25] text-cyprus/72 shadow-[0_16px_50px_rgba(11,33,49,0.05)]"
              >
                {card}
              </div>
            ))}
          </div>
          <div
            data-about-reveal
            className="mt-8 rounded-[8px] border border-primary/20 bg-primary p-6 text-white"
          >
            <p className="text-[clamp(24px,2.5vw,40px)] font-semibold leading-[1.08] tracking-[-0.04em]">
              Aucun projet n&apos;avance sans validation préalable de sa cohérence
              technique, économique et foncière.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
