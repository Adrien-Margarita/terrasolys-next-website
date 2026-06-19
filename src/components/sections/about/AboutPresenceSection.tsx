"use client";

import dynamic from "next/dynamic";
import presenceData from "@/components/sections/presence/presenceData.json";

const PresenceMap = dynamic(() => import("@/components/sections/presence/PresenceMap"), {
  ssr: false,
  loading: () => (
    <div className="grid size-full place-items-center bg-cyprus text-[15px] font-semibold text-white/62">
      Chargement de la carte
    </div>
  ),
});

export default function AboutPresenceSection() {
  return (
    <section
      data-about-pin-section
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-mist px-[19px] py-[92px] text-cyprus md:px-[64px] md:py-[96px] xl:py-10"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-cyprus/10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42vw] bg-[radial-gradient(circle_at_55%_42%,rgba(108,141,214,0.18),transparent_46%)] xl:block" />

      <div className="relative z-10 mx-auto grid w-[1524px] max-w-full gap-10 lg:grid-cols-[minmax(0,0.74fr)_minmax(560px,0.86fr)] lg:items-center lg:gap-12">
        <div data-about-reveal>
          <p className="mb-4 text-[15px] font-semibold uppercase tracking-[0.22em] text-primary">
            Présence terrain
          </p>
          <h2 className="max-w-[820px] text-[clamp(34px,4vw,64px)] font-semibold leading-[1] tracking-[clamp(-0.55px,-0.035vw,-0.18px)]">
            Une équipe proche des territoires et des porteurs de projets.
          </h2>
          <p className="mt-5 max-w-[700px] text-[clamp(16px,1vw,19px)] leading-[1.48] text-cyprus/68">
            ENERVIA s&apos;appuie sur des implantations structurées et des relais
            commerciaux départementaux pour qualifier les opportunités, échanger
            avec les propriétaires et accompagner les projets photovoltaïques au
            plus près du terrain.
          </p>

          <div className="mt-6 max-w-[740px] border-y border-cyprus/12 py-4">
            <dl className="grid gap-4 sm:grid-cols-3">
              {presenceData.offices.map((office) => (
                <div key={office.id}>
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.18em] text-primary">
                    {office.role}
                  </dt>
                  <dd className="mt-2 text-[clamp(17px,1.08vw,21px)] font-semibold leading-[1.12] text-cyprus">
                    {office.city}
                  </dd>
                  <dd className="mt-2 text-[13px] leading-[1.42] text-cyprus/62">
                    {office.address}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-5 flex max-w-[740px] flex-wrap gap-x-6 gap-y-3 text-[13px] font-semibold text-cyprus/58">
            <span className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary" />
              Implantations Enervia
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full border-2 border-cyprus/65 bg-white" />
              Relais commerciaux
            </span>
          </div>
        </div>

        <div
          data-about-reveal
          className="relative overflow-hidden rounded-[28px] border border-white/70 bg-white/52 p-2 shadow-[0_30px_110px_rgba(11,33,49,0.18)] backdrop-blur-xl md:p-3"
        >
          <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-cyprus/8" />
          <div className="relative h-[420px] overflow-hidden rounded-[22px] bg-cyprus/5 md:h-[500px] xl:h-[calc(100svh-190px)] xl:min-h-[420px] xl:max-h-[560px]">
            <PresenceMap />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-cyprus/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
