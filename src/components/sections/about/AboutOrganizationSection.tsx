import Image from "next/image";
import ombrieresPhotovoltaique from "@/app/images/ombrieres-photovoltaique.webp";
import { organizationNodes } from "./aboutData";

export default function AboutOrganizationSection() {
  return (
    <section
      data-about-pin-section
      className="flex min-h-[100svh] items-center bg-mist px-[19px] py-[92px] md:px-[64px] md:py-[96px] xl:py-10"
    >
      <div className="mx-auto grid w-[1524px] max-w-full gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(420px,0.75fr)] lg:items-center">
        <div>
          <div data-about-reveal>
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">
              Notre équipe
            </p>
            <h2 className="max-w-[860px] text-[clamp(32px,3.7vw,56px)] font-semibold leading-[1.02] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
              Une organisation structurée pour vous accompagner
            </h2>
            <p className="mt-7 max-w-[760px] text-[clamp(17px,1.08vw,20px)] leading-[1.45] text-cyprus/66 xl:mt-4">
              ENERVIA structure son dispositif autour d&apos;une direction,
              d&apos;une coordination commerciale, d&apos;un support
              administratif et d&apos;une présence terrain capable d&apos;échanger
              avec les porteurs de projets comme avec les partenaires solaires.
            </p>
          </div>

            <div data-about-stagger className="mt-10 grid gap-4 md:grid-cols-2 xl:mt-7 xl:gap-3">
            {organizationNodes.map((node) => (
              <article
                key={`${node.level}-${node.role}`}
                className="rounded-[8px] border border-cyprus/10 bg-white p-5 shadow-[0_18px_60px_rgba(11,33,49,0.06)] xl:p-3.5"
              >
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-primary">
                  {node.level}
                </p>
                <h3 className="mt-4 text-[26px] font-semibold leading-[1.08] tracking-[-0.035em] xl:mt-3 xl:text-[20px]">
                  {node.role}
                </h3>
                <p className="mt-2 text-[17px] font-semibold text-cyprus/64">
                  {node.name}
                </p>
                <p className="mt-4 text-[15px] leading-[1.5] text-cyprus/60 xl:mt-3 xl:text-[13px] xl:leading-[1.35]">
                  {node.text}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div data-about-reveal className="relative min-h-[600px] overflow-hidden rounded-[8px] bg-cyprus text-white xl:min-h-[420px]">
          <Image
            src={ombrieresPhotovoltaique}
            alt="Organisation commerciale Enervia"
            fill
            sizes="(min-width: 1024px) 34vw, 100vw"
            className="size-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cyprus via-cyprus/58 to-cyprus/10" />
          <div className="absolute inset-x-0 bottom-0 p-7">
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">
              Organigramme opérationnel
            </p>
            <div className="mt-6 grid gap-3">
              {["Direction générale", "Direction commerciale", "Équipe administrative", "Équipe terrain"].map((item) => (
                <div
                  key={item}
                  className="rounded-[8px] border border-white/14 bg-white/10 px-4 py-3 text-[16px] font-semibold text-white/82 backdrop-blur-md"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
